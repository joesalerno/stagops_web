import { events } from '../content/events'
import { Page } from '../site'

export default function UpcomingEvents() {
  return <Page title="Click the links below for current info about our 2026 events">
    <div className="event-links">
      {events.map(event => <a key={event.slug} href={event.warnorder} target="_blank" rel="noreferrer">{event.title}</a>)}
    </div>
  </Page>
}
