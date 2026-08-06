import fs from 'node:fs'
import path from 'node:path'
import { events } from '../src/content/events.js'
import { pastEventContent } from '../src/content/pastEventContent.js'
import { pastEventGalleries, pastEventImages, pastEvents } from '../src/content/pastEvents.js'
import { pastEventResources } from '../src/content/pastEventResources.js'
import { loreMedia } from '../src/content/loreMedia.js'

const root = process.cwd()

function writeMarkdown(directory, slug, fields, body = '') {
  const targetDirectory = path.join(root, directory)
  fs.mkdirSync(targetDirectory, { recursive: true })
  const frontmatter = Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')
  fs.writeFileSync(path.join(targetDirectory, `${slug}.md`), `---\n${frontmatter}\n---\n${body ? `\n${body.trim()}\n` : ''}`)
}

for (const event of events) {
  writeMarkdown('content/events', event.slug, {
    title: event.title,
    date: event.date,
    location: event.location,
    region: event.region,
    warnorder: event.warnorder,
    inviteOnly: event.italicTitle === true,
    italicTitle: event.italicTitle === true,
    italicNote: event.italicNote === true,
    note: event.note,
    titleSeparator: event.titleSeparator,
    datePrefix: event.datePrefix,
    dateSeparator: event.dateSeparator,
    locationSeparator: event.locationSeparator,
    suffix: event.suffix,
  }, event.description)
}

for (const event of pastEvents) {
  const content = pastEventContent[event.slug] || {}
  const images = content.images?.length ? content.images : (pastEventGalleries[event.slug] || (pastEventImages[event.slug] ? [pastEventImages[event.slug]] : []))
  const resources = [...(content.resources || []), ...(pastEventResources[event.slug] || [])]
    .filter((resource, index, list) => list.findIndex((item) => item.href === resource.href && item.label === resource.label) === index)
  writeMarkdown('content/past-events', event.slug, {
    title: event.title,
    heading: content.heading,
    images,
    resources,
  }, content.copy || '')
}

const loreSource = fs.readFileSync(path.join(root, 'src/content/lore.js'), 'utf8')
const sectionPattern = /title: '([^']+)',\s+image: [^,]+,\s+entries: \[([\s\S]*?)\n    \],/g
const entryPattern = /\{ title: '((?:\\'|[^'])+)', slug: '([^']+)'(?:, published: false)? \}/g
let sectionMatch
while ((sectionMatch = sectionPattern.exec(loreSource))) {
  const [, section, entriesSource] = sectionMatch
  let entryMatch
  while ((entryMatch = entryPattern.exec(entriesSource))) {
    const [, rawTitle, slug] = entryMatch
    const published = !entryMatch[0].includes('published: false')
    if (!published) continue
    const title = rawTitle.replaceAll("\\'", "'")
    writeMarkdown('content/lore', slug, {
      title,
      section,
      published,
      images: loreMedia[slug] || [],
      sourcePath: slug === 'antlers-gallery' ? '/antlers/gallery' : `/${slug}`,
    })
  }
}
