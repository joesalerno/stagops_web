import { Link } from 'react-router-dom'
import { Page } from '../site'
import { pastEventImages, pastEvents } from '../content/pastEvents'

export default function Media() {
  return <Page title="Click the patches below for past event details">
    <div className="media-list">
      {pastEvents.map(({ slug, title }) => <Link className="media-event" key={slug} to={`/media/${slug}`}>
        {pastEventImages[slug] && <img src={pastEventImages[slug]} alt="" loading="lazy" />}
        <span>{title}</span>
      </Link>)}
    </div>
  </Page>
}
