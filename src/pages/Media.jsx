import { Link } from 'react-router-dom'
import { useTinaCollection } from '../content/tina'
import { Page } from '../site'
import { pastEventImages, pastEvents, pastEventThumbnails } from '../content/pastEvents'
import { pastEventContent } from '../content/pastEventContent'

export default function Media() {
  const archiveEvents = useTinaCollection('pastEvent', pastEvents)
  const events = <div className="media-list">
      {archiveEvents.map((event) => {
        const thumb = pastEventThumbnails[event.slug] || event.images?.[0] || pastEventImages[event.slug] || pastEventContent[event.slug]?.images?.[0]
        return <Link className="media-event" key={event.slug} to={`/media/${event.slug}`}>
          {thumb && <img src={thumb} alt={event.title} loading="lazy" />}
          <span>{event.title}</span>
        </Link>
      })}
    </div>
  return <Page contentPath="media.md" title="Click the patches below for past event details" className="media-page" after={events} />
}
