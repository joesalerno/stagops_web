import { useEffect } from 'react'
import { Page } from '../site'

export default function Sponsors() {
  useEffect(() => {
    document.title = 'PARTNERS — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  return <Page contentPath="sponsors.md" title="PARTNERS" light className="sponsors-page">
    <div className="sponsors-grid">
      <section className="sponsor-item">
        <h4>High Power Airsoft</h4>
        <p>HPA provides Chrono BBs and raffle prizes. Check out there offerings and innovative projects at<br /><a href="https://highpowerairsoft.com" target="_blank" rel="noreferrer">https://highpowerairsoft.com/</a></p>
      </section>
      <section className="sponsor-item">
        <h4>Amped Airsoft</h4>
        <p><a href="https://Ampedairsoft.com" target="_blank" rel="noreferrer">Ampedairsoft.com</a> are rad dudes who run one of the best shops in the US.</p>
      </section>
      <section className="sponsor-item">
        <h4>Nocturn Industries</h4>
        <p><a href="https://nocturnindustries.com" target="_blank" rel="noreferrer">nocturnindustries.com</a> are N.H. based designers of innovative lightweight and high tolerance night vision systems; providers of night vision rental/sales/and services; as well as milsim/airsoft players in the local and national scene.</p>
      </section>
      <section className="sponsor-item">
        <h4>Extreme Airsoft</h4>
        <p><a href="https://extremeairsoftri.com/" target="_blank" rel="noreferrer">https://extremeairsoftri.com/</a></p>
        <p>Is a premier indoor facility, staffed with great people who are players themselves, and offer an excellent mobile support/store at select events</p>
      </section>
      <section className="sponsor-item">
        <h4>Night Vision Rentals</h4>
        <p><a href="https://nightvisionrentals.com" target="_blank" rel="noreferrer">nightvisionrentals.com</a> provides our players with high quality rental options for use at select events.</p>
      </section>
      <section className="sponsor-item">
        <h4>Sisu Milsim</h4>
        <p>While not an official sponsor per-se, her assistance on and off the field is invaluable and she makes some mean costume bits for your extravagantly unique milsim impression</p>
        <p><a href="https://www.etsy.com/shop/SisuMilsim" target="_blank" rel="noreferrer">Find some unique gear here-</a></p>
      </section>
      <section className="sponsor-item">
        <h4>Green Mountain Rovers</h4>
        <p>Experienced importers of foreign military vehicles, GMR (no relation to the airsoft team) often provides military vehicles to STAGOPS and other’s events. Own your own piece of legit militaria here- <a href="http://gmr4x4.com" target="_blank" rel="noreferrer">http://gmr4x4.com/</a></p>
      </section>
    </div>
  </Page>
}
