import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../site'
import { loreSections } from '../content/lore'

function LoreEntries({ entries }) {
  return <div className="lore-links">{entries.map((entry) => entry.published === false
    ? <span key={entry.slug} className="lore-link-unlinked">{entry.title}</span>
    : <Link key={entry.slug} to={entry.slug === 'antlers-gallery' ? '/antlers/gallery' : `/${entry.slug}`}>{entry.title}</Link>)}</div>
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
  return <Page contentPath="lore.md" title="WANKAPEDIA- STAGOVERSE LORE" light className="lore-menu-page" after={sections}>
    <p><em>(Click for insignia, background, &amp; history)</em></p>
  </Page>
}
