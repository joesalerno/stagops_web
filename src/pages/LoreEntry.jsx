import { useParams } from 'react-router-dom'
import { Page } from '../site'
import { loreEntries } from '../content/lore'

export default function LoreEntry() {
  const { slug } = useParams()
  const entry = loreEntries.find((item) => item.slug === slug)

  if (!entry) return <Page title="Lore entry not found" light />

  return <Page title={entry.title} light>
    <p className="lore-section-label">{entry.section}</p>
    <div className="lore-gallery">{entry.images.map((image, index) => <img key={image} className="lore-image" src={image} alt={`${entry.title} insignia and field reference ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />)}</div>
    <div className="lore-copy">{entry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
  </Page>
}
