import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../site'

const ANTLER_COVER = 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1706820152491-O9WXRLARDX2R4GDP2IR7/2024-02-01+15.19.43.jpg'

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
