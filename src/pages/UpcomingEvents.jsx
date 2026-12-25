import { useEffect } from 'react'
import { events } from '../content/events'
import { useTinaCollection } from '../content/tina'
import { Page } from '../site'

export default function UpcomingEvents() {
  useEffect(() => {
    document.title = 'General 2 — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  const upcomingEvents = useTinaCollection('event', events)
  const links = <div className="event-links">
      {upcomingEvents.map((event) => event.warnorder
        ? <a key={event.slug} href={event.warnorder} target="_blank" rel="noreferrer">{event.title}</a>
        : <span key={event.slug}>{event.title} - Invite only</span>)}
    </div>
  return <Page contentPath="upcoming-events.md" title="Click the links below for current info about our 2026 events" className="upcoming-events-page" after={links} />
}
