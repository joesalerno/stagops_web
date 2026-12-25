import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../site'

const ANTLER_COVER = '/media/site/antlers-cover.jpg'

export default function Antlers() {
  useEffect(() => {
    document.title = 'ANTLERS — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  return <Page title={null} light className="antlers-page">
    <div className="antlers-grid">
      <Link className="antlers-card" to="/antlers/gallery">
        <img src={ANTLER_COVER} alt="Antler Gallery" />
        <h3>Antler Gallery</h3>
      </Link>
    </div>
  </Page>
}
