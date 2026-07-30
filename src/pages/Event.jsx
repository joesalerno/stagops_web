import { useParams } from 'react-router-dom'
import { events } from '../content/events'
import { Page } from '../site'

export default function Event() {
  const { slug } = useParams()
  const event = events.find((item) => item.slug === slug)
  if (!event) return <Page title="Event not found" />
  return <Page title={event.title}>
    {event.image && <img className="wide-image" src={event.image} alt="" />}
    <p>{event.date} - {event.location}, {event.region}</p>
    <p>{event.description}</p>
  </Page>
}
