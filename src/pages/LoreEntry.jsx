import { useParams } from 'react-router-dom'
import { TinaContent, useTinaDocument } from '../content/tina'
import { Page } from '../site'
import { loreEntries } from '../content/lore'

export default function LoreEntry() {
  const { slug, loreSlug } = useParams()
  const entrySlug = slug || loreSlug || 'antlers-gallery'
  const fallbackEntry = loreEntries.find((item) => item.slug === entrySlug)
  const entry = useTinaDocument('loreEntry', `${entrySlug}.md`, fallbackEntry)

  if (!entry) return <Page title="Lore entry not found" light />

  return <Page title={entry.title} light>
    <p className="lore-section-label">{entry.section}</p>
    <div className="lore-gallery">{entry.images.map((image, index) => <img key={image} className="lore-image" src={image} alt={`${entry.title} insignia and field reference ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />)}</div>
    {(entry.body || entry.paragraphs?.length > 0) && <div className="lore-copy"><TinaContent content={entry.body} fallback={entry.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>) } /></div>}
    <p className="lore-source"><a href={`https://www.stagops.com${entry.sourcePath}`} target="_blank" rel="noreferrer">Read the original STAGOVERSE history and references</a></p>
  </Page>
}
