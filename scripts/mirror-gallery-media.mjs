import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

// Mirrors remaining Squarespace CDN gallery images referenced in
// content/past-events/*.md and src/content/pastEventContent.js into
// public/media/gallery/ and rewrites references to local paths.
//
// Usage:
//   node scripts/mirror-gallery-media.mjs --dry-run
//   node scripts/mirror-gallery-media.mjs

const dryRun = process.argv.includes('--dry-run')
const outDir = path.join('public', 'media', 'gallery')
const targets = [
  ...fs.readdirSync(path.join('content', 'past-events'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => path.join('content', 'past-events', f)),
  path.join('src', 'content', 'pastEventContent.js'),
  path.join('src', 'content', 'pastEvents.js'),
]

const cdnPattern = /https:\/\/images\.squarespace-cdn\.com\/content\/v1\/[^"')\s,]+/g
const urlToLocal = new Map()

for (const file of targets) {
  const text = fs.readFileSync(file, 'utf8')
  for (const match of text.matchAll(cdnPattern)) {
    const raw = match[0]
    const base = raw.split('?')[0]
    if (!urlToLocal.has(base)) {
      const hash = crypto.createHash('sha1').update(base).digest('hex').slice(0, 12)
      const extMatch = base.match(/\.(jpg|jpeg|png|gif|webp)$/i)
      const ext = extMatch ? extMatch[1].toLowerCase() : 'jpg'
      urlToLocal.set(base, {
        downloadUrl: ext === 'gif' ? base : `${base}?format=1000w`,
        localPath: `/media/gallery/${hash}.${ext}`,
        diskPath: path.join(outDir, `${hash}.${ext}`),
      })
    }
  }
}

console.log(`Found ${urlToLocal.size} unique Squarespace CDN gallery images.`)
if (dryRun) {
  console.log('Dry run only — no files downloaded or modified.')
  process.exit(0)
}

fs.mkdirSync(outDir, { recursive: true })
let downloaded = 0
let skipped = 0
let failed = 0

const entries = [...urlToLocal.entries()]
const concurrency = 8
let nextIndex = 0

async function downloadWithRetry(url) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return Buffer.from(await res.arrayBuffer())
    } catch (err) {
      if (attempt === 2) throw err
    }
  }
}

async function worker() {
  while (nextIndex < entries.length) {
    const [base, entry] = entries[nextIndex++]
    if (fs.existsSync(entry.diskPath)) {
      skipped++
      continue
    }
    try {
      const buf = await downloadWithRetry(entry.downloadUrl)
      fs.writeFileSync(entry.diskPath, buf)
      downloaded++
    } catch (err) {
      failed++
      console.error(`FAILED: ${base} (${err.message})`)
    }
    const done = downloaded + skipped + failed
    if (done % 100 === 0 || done === entries.length) {
      console.log(`Progress: ${done}/${entries.length} (${downloaded} downloaded, ${skipped} skipped, ${failed} failed)`)
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, worker))

for (const file of targets) {
  let text = fs.readFileSync(file, 'utf8')
  const updated = text.replace(cdnPattern, (raw) => {
    const entry = urlToLocal.get(raw.split('?')[0])
    return entry && fs.existsSync(entry.diskPath) ? entry.localPath : raw
  })
  if (updated !== text) fs.writeFileSync(file, updated)
}

console.log(`Done: ${downloaded} downloaded, ${skipped} skipped, ${failed} failed.`)
