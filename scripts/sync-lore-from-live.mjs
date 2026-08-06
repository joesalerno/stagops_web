import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const source = fs.readFileSync(path.join(root, 'src/content/lore.js'), 'utf8')
const sourcePath = (slug) => slug === 'antlers-gallery' ? '/antlers/gallery' : `/${slug}`

function parseEntries() {
  const sections = []
  const sectionPattern = /title: '([^']+)',\s+image: [^,]+,\s+entries: \[([\s\S]*?)\n    \],/g
  const entryPattern = /\{ title: '((?:\\'|[^'])+)', slug: '([^']+)'(?:, published: false)? \}/g
  let sectionMatch

  while ((sectionMatch = sectionPattern.exec(source))) {
    const [, section, entriesSource] = sectionMatch
    const entries = []
    let entryMatch

    while ((entryMatch = entryPattern.exec(entriesSource))) {
      entries.push({
        title: entryMatch[1].replaceAll("\\'", "'"),
        slug: entryMatch[2],
        published: !entryMatch[0].includes('published: false'),
      })
    }

    sections.push({ section, entries })
  }

  return sections
}

function decodeHtml(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#([0-9]+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&ldquo;/gi, '“')
    .replace(/&rdquo;/gi, '”')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&rsquo;/gi, '’')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
}

function cleanText(value) {
  return decodeHtml(value
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .trim()
}

function extractDocumentTitle(html) {
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]
  return title ? cleanText(title) : ''
}

function extractPage(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || ''
  const blocks = []
  const blockPattern = /<(h[1-6]|p)\b[^>]*>([\s\S]*?)<\/\1>/gi
  let blockMatch

  while ((blockMatch = blockPattern.exec(main))) {
    const text = cleanText(blockMatch[2])
    if (text) blocks.push({ type: blockMatch[1].toLowerCase(), text })
  }

  const images = []
  const imagePattern = /<img\b[^>]*>/gi
  let imageMatch

  while ((imageMatch = imagePattern.exec(main))) {
    const tag = imageMatch[0]
    const attributes = [...tag.matchAll(/(?:data-src|src|data-image|data-srcset)=["']([^"']+)["']/gi)]
    for (const [, rawValue] of attributes) {
      const value = decodeHtml(rawValue).match(/https?:\/\/images\.squarespace-cdn\.com[^\s,]+/)?.[0]
      if (!value) continue
      const normalized = value.replace(/[?].*$/, '')
      if (!images.includes(normalized)) images.push(normalized)
      break
    }
  }

  const titleBlock = blocks.find(({ type }) => /^h[1-6]$/.test(type))
  return {
    title: titleBlock?.text || '',
    blocks: titleBlock ? blocks.slice(blocks.indexOf(titleBlock) + 1) : blocks,
    images,
  }
}

function fileName(url) {
  return decodeURIComponent(new URL(url).pathname.split('/').pop()).replace(/[<>:"/\\|?*]/g, '_')
}

async function downloadImage(url, slug, usedNames) {
  const originalName = fileName(url)
  const extension = path.extname(originalName)
  const baseName = path.basename(originalName, extension)
  let name = originalName
  let suffix = 2
  while (usedNames.has(name)) name = `${baseName}-${suffix++}${extension}`
  usedNames.add(name)
  const relativePath = `/media/lore/${slug}/${name}`
  const target = path.join(root, 'public', relativePath.slice(1))
  fs.mkdirSync(path.dirname(target), { recursive: true })
  if (!fs.existsSync(target)) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Unable to download ${url}: ${response.status}`)
    fs.writeFileSync(target, Buffer.from(await response.arrayBuffer()))
  }
  return relativePath
}

function writeMarkdown(slug, fields, blocks) {
  const frontmatter = Object.entries(fields)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')
  const body = blocks.map(({ type, text }) => `${type === 'p' ? '' : `${'#'.repeat(Number(type.slice(1)))} `}${text}`).join('\n\n')
  const target = path.join(root, 'content/lore', `${slug}.md`)
  fs.writeFileSync(target, `---\n${frontmatter}\n---\n${body ? `\n${body}\n` : ''}`)
}

const remoteEntries = {}
for (const { section, entries } of parseEntries()) {
  for (const entry of entries) {
    if (!entry.published) continue
    const url = `https://www.stagops.com${sourcePath(entry.slug)}`
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Unable to fetch ${url}: ${response.status}`)
    const html = await response.text()
    const page = extractPage(html)
    const images = []
    const usedNames = new Set()
    for (const image of page.images) images.push(await downloadImage(image, entry.slug, usedNames))
    const title = page.title || entry.title
    remoteEntries[entry.slug] = {
      title,
      pageTitle: extractDocumentTitle(html),
      section,
      published: true,
      images,
      paragraphs: page.blocks.filter(({ type }) => type === 'p').map(({ text }) => text),
      blocks: page.blocks,
      sourcePath: sourcePath(entry.slug),
    }
    writeMarkdown(entry.slug, {
      title,
      section,
      published: true,
      images,
      sourcePath: sourcePath(entry.slug),
    }, page.blocks)
    console.log(`${entry.slug}: ${images.length} images, ${page.blocks.length} content blocks`)
  }
}

fs.writeFileSync(path.join(root, 'src/content/loreRemote.js'), `export const loreRemote = ${JSON.stringify(remoteEntries, null, 2)}\n`)