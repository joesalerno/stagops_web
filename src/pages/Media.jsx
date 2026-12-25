import { Link } from 'react-router-dom'
import { useTinaCollection } from '../content/tina'
import { Page } from '../site'
import { pastEventImages, pastEvents } from '../content/pastEvents'
import { pastEventContent } from '../content/pastEventContent'

export default function Media() {
  const archiveEvents = useTinaCollection('pastEvent', pastEvents)
  const events = <div className="media-list">
      {archiveEvents.map((event) => <Link className="media-event" key={event.slug} to={`/media/${event.slug}`}>
        {(event.images?.[0] || pastEventImages[event.slug] || pastEventContent[event.slug]?.images?.[0]) && <img src={event.images?.[0] || pastEventImages[event.slug] || pastEventContent[event.slug].images[0]} alt="" loading="lazy" />}
        <span>{event.title}</span>
      </Link>)}
    </div>
  return <Page contentPath="media.md" title="Click the patches below for past event details" className="media-page" after={events} />
}
