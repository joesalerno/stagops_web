import { Link } from 'react-router-dom'
import { Page } from '../site'
import { loreSections } from '../content/lore'

function LoreEntries({ entries }) {
  return <div className="lore-links">{entries.map(({ title, slug }) => <Link key={slug} to={`/lore/${slug}`}>{title}</Link>)}</div>
}

export default function Lore() {
  return <Page title="WANKAPEDIA- STAGOVERSE LORE" light>
    <p className="lore-intro"><em>(Click for insignia, background, &amp; history)</em></p>
    <div className="lore-sections">{loreSections.map(({ title, entries }) => <section className="lore-section" key={title}>
      <h2>{title}</h2>
      <LoreEntries entries={entries} />
    </section>)}</div>
  </Page>
}
