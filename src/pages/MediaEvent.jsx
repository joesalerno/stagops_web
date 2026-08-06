import { Link, useParams } from 'react-router-dom'
import { TinaContent, useTinaCollection, useTinaDocument } from '../content/tina'
import { pastEventImages, pastEvents } from '../content/pastEvents'
import { pastEventContent } from '../content/pastEventContent'
import { pastEventResources } from '../content/pastEventResources'
import { Page } from '../site'

export default function MediaEvent() {
  const { slug } = useParams()
  const fallbackEvent = pastEvents.find((item) => item.slug === slug)
  const archiveEvents = useTinaCollection('pastEvent', pastEvents)
  const fallbackContent = pastEventContent[slug] || {}
  const fallbackDocument = {
    ...fallbackEvent,
    heading: fallbackContent.heading,
    images: fallbackContent.images?.length ? fallbackContent.images : (pastEventImages[slug] ? [pastEventImages[slug]] : []),
    resources: [...(fallbackContent.resources || []), ...(pastEventResources[slug] || [])],
    body: fallbackContent.copy,
  }
  const content = useTinaDocument('pastEvent', slug ? `${slug}.md` : null, fallbackDocument)
  const event = archiveEvents.find((item) => item.slug === slug) || fallbackEvent
  const eventIndex = archiveEvents.findIndex((item) => item.slug === slug)
  const previousEvent = eventIndex > 0 ? archiveEvents[eventIndex - 1] : null
  const nextEvent = eventIndex >= 0 && eventIndex < archiveEvents.length - 1 ? archiveEvents[eventIndex + 1] : null
  const gallery = content?.images?.length > 0 ? content.images : (pastEventImages[slug] ? [pastEventImages[slug]] : [])
  const resources = [...(content?.resources || []), ...(pastEventResources[slug] || [])].filter((resource, index, list) => list.findIndex((item) => item.href === resource.href && item.label === resource.label) === index)

  if (!event) return <Page title="Past event not found" />

  return <Page title={(content?.heading || event.title).toUpperCase()} light>
    {gallery.length > 0 && <div className="archive-gallery">{gallery.map((image, index) => <img key={image} className="wide-image" src={image} alt={`${event.title} archive image ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />)}</div>}
    {content?.body && <div className="archive-copy"><TinaContent content={content.body} fallback={<p>{content.body}</p>} /></div>}
    {resources.length > 0 && <div className="archive-resources">
      {resources.map(({ label, href }) => href ? <a key={`${label}-${href}`} href={href} target="_blank" rel="noreferrer">{label}</a> : <span key={label}>{label}</span>)}
    </div>}
    <nav className="archive-pagination" aria-label="Past event navigation">
      {previousEvent ? <Link to={`/media/${previousEvent.slug}`}>Previous {previousEvent.title}</Link> : <span />}
      {nextEvent ? <Link to={`/media/${nextEvent.slug}`}>Next {nextEvent.title}</Link> : <span />}
    </nav>
    <p><Link to="/media">Back to past events</Link></p>
  </Page>
}