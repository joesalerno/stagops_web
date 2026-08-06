import { useParams } from 'react-router-dom'
import { events } from '../content/events'
import { TinaContent, useTinaDocument } from '../content/tina'
import { Page } from '../site'

export default function Event() {
  const { slug } = useParams()
  const fallbackEvent = events.find((item) => item.slug === slug)
  const event = useTinaDocument('event', slug ? `${slug}.md` : null, fallbackEvent)
  if (!event) return <Page title="Event not found" />
  return <Page title={event.title}>
    {event.image && <img className="wide-image" src={event.image} alt="" />}
    <p>{event.date} - {event.location}, {event.region}</p>
    <TinaContent content={event.description} fallback={<p>{event.description}</p>} />
  </Page>
}
