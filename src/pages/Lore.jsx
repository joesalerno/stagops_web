import { Link } from 'react-router-dom'
import { useTinaCollection } from '../content/tina'
import { Page } from '../site'
import { loreSections } from '../content/lore'

function LoreEntries({ entries }) {
  return <div className="lore-links">{entries.filter((entry) => entry.published !== false).map(({ title, slug }) => <Link key={slug} to={slug === 'antlers-gallery' ? '/antlers/gallery' : `/${slug}`}>{title}</Link>)}</div>
}

export default function Lore() {
  const entries = useTinaCollection('loreEntry', loreSections.flatMap(({ title, entries }) => entries.map((entry) => ({ ...entry, section: title }))))
  const sections = <div className="lore-sections">{loreSections.map(({ title }) => <section className="lore-section" key={title}>
      <h2>{title}</h2>
      <LoreEntries entries={entries.filter((entry) => entry.section === title)} />
    </section>)}</div>
  return <Page contentPath="lore.md" title="WANKAPEDIA- STAGOVERSE LORE" light after={sections} />
}
