import { TinaContent, useTinaCollection } from '../content/tina'
import { Page } from '../site'

const fallbackTypes = [
  { slug: 'stratops', title: 'STRATEGIC OPERATIONS - STRATOPS', image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631994810849-GRWZ7F28VJI7QT4P3UZP/A+Stratops+logo+TOWER+6x8+72+dpi.png?format=750w', body: 'STRATOPs are epic-scale force-on-force events featuring combat vehicles, OPFOR/actors, pyro, blanks, special missions, challenging scenarios, and more. The next STRATOPS are Spring Offensive 18, May 29-31; Clawhammer 8, June 27; and Autumn Justice 19, October 16-18.' },
  { slug: 'fdx', title: 'FIELD DEPLOYMENT EXERCISES (FDX)', image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631994863587-X2VUUSVNL0ZY4R5UKLX6/C+FIELDEX+logo+8x6+72dpi.jpg?format=750w', body: 'FDXs are 24-36 hour continuous milsim experiences where players join a unit living in the field for the entire duration under austere conditions. The next FDX is Midsummer Nightmare 9 at Delta Action Sports in Rindge, NH, August 21-23, 2026.' },
  { slug: 'tier-1', title: 'STAGOPS TIER-1 EVENTS', image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631994950680-Q8DYO83HXHDFO4NQQU0E/B+Tier+1_TACOPS+logo+8x6+72.jpg?format=750w', body: 'Small unit advanced tactical simulations featuring high stakes, pass/fail JSOC/SOF-based missions. 21+, advanced milsim, invite only. The next Tier-1 event is November 21, 2026.' },
  { slug: 'training', title: 'STAGOPS TRAINING & DEVELOPMENT', image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631995094437-IYMJYF0ON7MZUXIJ9KPI/D+T+and+D+logo+72dpi+6x8.jpg?format=750w', body: 'Military and airsoft tactical trainers help you fight decisively in any terrain, any time, and under any conditions. STAGHUNT runs April 24-26, 2026 at Advanced Action Sports in Granville, MA.' },
]

function Type({ title, image, body }) { return <article className="type"><img src={image} alt={title} /><div><h2>{title}</h2><TinaContent content={body} fallback={<p>{body}</p>} /></div></article> }

export default function EventTypes() {
  const types = useTinaCollection('eventType', fallbackTypes)
  return <Page title="EVENT TYPES" light>
    {types.map((type) => <Type key={type.slug} {...type} />)}
  </Page>
}
