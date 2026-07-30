import { Link, useParams } from 'react-router-dom'
import { pastEventImages, pastEvents } from '../content/pastEvents'
import { pastEventContent } from '../content/pastEventContent'
import { pastEventResources } from '../content/pastEventResources'
import { Page } from '../site'

export default function MediaEvent() {
  const { slug } = useParams()
  const event = pastEvents.find((item) => item.slug === slug)
  const eventIndex = pastEvents.findIndex((item) => item.slug === slug)
  const previousEvent = eventIndex > 0 ? pastEvents[eventIndex - 1] : null
  const nextEvent = eventIndex >= 0 && eventIndex < pastEvents.length - 1 ? pastEvents[eventIndex + 1] : null
  const content = pastEventContent[slug] || {}
  const gallery = content.images?.length > 0 ? content.images : (pastEventImages[slug] ? [pastEventImages[slug]] : [])
  const resources = [...(content.resources || []), ...(pastEventResources[slug] || [])].filter((resource, index, list) => list.findIndex((item) => item.href === resource.href && item.label === resource.label) === index)

  if (!event) return <Page title="Past event not found" />

  return <Page title={(content.heading || event.title).toUpperCase()}>
    {gallery.length > 0 && <div className="archive-gallery">{gallery.map((image, index) => <img key={image} className="wide-image" src={image} alt={`${event.title} archive image ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />)}</div>}
    {content.copy && <p className="archive-copy">{content.copy}</p>}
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