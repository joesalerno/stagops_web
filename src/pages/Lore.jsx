import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../site'
import { loreSections } from '../content/lore'

function LoreEntries({ entries }) {
  return <div className="lore-links">{entries.filter((entry) => entry.published !== false).map(({ title, slug }) => <Link key={slug} to={slug === 'antlers-gallery' ? '/antlers/gallery' : `/${slug}`}>{title}</Link>)}</div>
}

export default function Lore() {
  useEffect(() => {
    document.title = 'STAGOVERSE LORE (WANKAPEDIA) — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  const sections = <div className="lore-sections">{loreSections.map(({ title, entries: sectionEntries }) => <section className="lore-section" key={title}>
      <h2>{title}</h2>
      <LoreEntries entries={sectionEntries} />
    </section>)}</div>
  return <Page contentPath="lore.md" title="WANKAPEDIA- STAGOVERSE LORE" light className="lore-menu-page" after={sections} />
}
