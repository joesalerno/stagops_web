import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { TinaContent, useTinaDocument } from '../content/tina'
import { Page } from '../site'
import { loreEntries } from '../content/lore'

export default function LoreEntry() {
  const { slug, loreSlug } = useParams()
  const entrySlug = slug || loreSlug || 'antlers-gallery'
  const fallbackEntry = loreEntries.find((item) => item.slug === entrySlug)
  const entry = useTinaDocument('loreEntry', `${entrySlug}.md`, fallbackEntry)
  const pageTitle = entry?.pageTitle || fallbackEntry?.pageTitle

  useEffect(() => {
    document.title = pageTitle || 'STAGOPS'
  }, [pageTitle])

  if (!entry) return <Page title="Lore entry not found" light />

  const images = entry.images || []
  const fallbackBlocks = entry.blocks?.length ? entry.blocks : fallbackEntry?.blocks?.length ? fallbackEntry.blocks : entry.paragraphs?.map((text) => ({ type: 'p', text }))
  const story = fallbackBlocks?.some(({ type }) => type !== 'p')
  const content = <TinaContent content={entry.body} fallback={fallbackBlocks?.map(({ type, text }, index) => type === 'p' ? <p key={`${type}-${index}`}>{text}</p> : <h3 key={`${type}-${index}`}>{text}</h3>)} />

  return <Page title={null} light className={`lore-entry-page${story ? ' lore-entry-story-page' : ''}`}>
    <div className={`lore-entry${story ? ' lore-entry-story' : ''}`}>
      {story && <div className="lore-entry-hero">
        <img className="lore-entry-hero-image" src={images[0]} alt="" />
        <h1>{entry.title}</h1>
      </div>}
      {!story && <div className="lore-entry-layout">
        <div className="lore-copy"><h1>{entry.title}</h1>{content}</div>
        <div className="lore-gallery">{images.map((image, index) => <img key={`${image}-${index}`} className="lore-image" src={image} alt={`${entry.title} insignia and field reference ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />)}</div>
      </div>}
      {story && <div className="lore-copy">{content}</div>}
      {story && <div className="lore-gallery">{images.slice(1).map((image, index) => <img key={`${image}-${index}`} className="lore-image" src={image} alt={`${entry.title} insignia and field reference ${index + 2}`} loading={index === 0 ? 'eager' : 'lazy'} />)}</div>}
    </div>
  </Page>
}
