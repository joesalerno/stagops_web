import { Link } from 'react-router-dom'
import { Page } from '../site'

const pastEvents = ['Midsummer Nightmare 8 - Savage Luau', 'Clawhammer 7', 'Spring Offensive 17 - Battle for Balistovia', 'STAGHUNT 2025', 'Autumn Justice 17', 'Midsummer Nightmare 7', 'Clawhammer 6', 'Spring Offensive 16', 'OPERATION: SCAPEGOAT', 'Autumn Justice 16', 'Midsummer Nightmare 6']

export default function Media() {
  return <Page title="Click the patches below for past event details">
    <div className="media-list">
      {pastEvents.map(title => <Link key={title} to="/media">{title}</Link>)}
    </div>
  </Page>
}
