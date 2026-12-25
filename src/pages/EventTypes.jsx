import { useEffect } from 'react'

const eventTypeSections = [
  {
    slug: 'stratops',
    title: 'STRATEGIC OPERATIONS-',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631994810849-GRWZ7F28VJI7QT4P3UZP/A+Stratops+logo+TOWER+6x8+72+dpi.png?format=750w',
    paragraphs: [
      'STRATOPs are Epic-scale Force on Force events that feature combat vehicles (AO dependent), opfor/actors (STAGOPS REDTEAM), pyro/blanks/special effects, special missions, challenging scenarios, and more. Our most “Game Like” experience, STRATOPS remain experience based in a storyline that links each event into the next and are Typically 16+, Entry level to Intermediate MILSIM. (Ex- Autumn Justice, Clawhammer, October Surprise, Spring Offensive.)',
      'The next STRATOPS-',
      'SPRING OFFENSIVE 18- MAY 29-31, 2026',
      'CLAWHAMMER 8- JUNE 27, 2026.',
      'AUTUMN JUSTICE 19- OCTOBER 16-18, 2026',
      'Follow our IG and Facebook pages for updates.',
    ],
  },
  {
    slug: 'fdx',
    title: 'FIELD DEPLOYMENT EXERCISES (FDX)',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631994863587-X2VUUSVNL0ZY4R5UKLX6/C+FIELDEX+logo+8x6+72dpi.jpg?format=750w',
    paragraphs: [
      'FDX’s are 24-36 hour continuous milsim experiences where players join a unit living in the field for the entire duration under austere conditions, facing a variety of unique challenges, resolving realistic scenarios while opposed by a professional opfor unit. FDXs are 21 plus, Intermediate to advanced MILSIM with an explicit expectation of sleep deprivation, psychological, and physical stresses as a required component you must adapt for. There is no safe zones, or car access during an FDX. (Ex- MidSummer Nightmare.)',
      'The Next FDX-',
      'Midsummer Nightmare 9-\nDelta Action Sports, Rindge NH,\nAugust 21-23, 2026',
      'Follow our IG and Facebook pages for updates.',
    ],
  },
  {
    slug: 'tier-1',
    title: 'STAGOPS TIER-1 EVENTS-',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631994950680-Q8DYO83HXHDFO4NQQU0E/B+Tier+1_TACOPS+logo+8x6+72.jpg?format=750w',
    paragraphs: [
      'Small unit advanced tactical simulations where each unit briefs, plots, and executes a revolving series of high stakes, pass/fail, JSOC/SOF based missions, in a complex storyline against a sophisticated enemy network (Portrayed by STAGOPS REDTEAM). After dark, the event culminates in a complex force on force pass/fail SOF raid of historic proportions. 21+, advanced milsim, invite only. (Ex- Operation Copper Green, JTF- Manticore, OP:SCAPEGOAT, OP:RADIANT DAWN, etc)',
      'The Next T1- November 21, 2026\n(INVITE ONLY)',
      'Follow our IG and Facebook pages for updates.',
    ],
  },
  {
    slug: 'training',
    title: 'STAGOPS TRAINING & DEVELOPMENT-',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1631995094437-IYMJYF0ON7MZUXIJ9KPI/D+T+and+D+logo+72dpi+6x8.jpg?format=750w',
    paragraphs: [
      'Military and Airsoft Tactical trainers help you fight decisively in any terrain, any time, and under any conditions through easy to stack lessons based on combat psychology, building individual and shared skillsets. Open to all ages and experience levels. (Ex- TACAPPS, Staghunt, Kill and Grill, Low Light, No Light, Maritime ops, etc.)',
      'The Next T&D Events-',
      'STAGHUNT (2 day weekend of training by military and airsoft professionals)- April 24-26 2026\nAdvanced Action Sports, Granville MA',
      'Low Light, No Light- Possibly a component of Spring Offensive and Autumn Justice TBA',
      'Follow our IG and Facebook pages for updates.',
    ],
  },
]

const legacyEventList = [
  {
    title: 'Midsummer Nightmare: 4',
    date: 'Fri, Aug 20, 2021 4:00 PM – Sun, Aug 22, 2021 12:00 PM',
    href: 'https://www.stagops.com/eventypes/midsummer-nightmare-4',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=Midsummer%20Nightmare%3A%204&dates=20210820T200000Z/20210822T160000Z',
  },
  {
    title: 'CLAWHAMMER 3: SHATTERED IDOLS',
    date: 'Saturday, June 26, 2021 · 7:30 AM – 5:00 PM',
    href: 'https://www.stagops.com/eventypes/clawhammer-3-shattered-idols',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=CLAWHAMMER%203%3A%20SHATTERED%20IDOLS&dates=20210626T113000Z/20210626T210000Z',
  },
  {
    title: 'Spring Offensive 13',
    date: 'Sat, May 22, 2021 7:00 AM – Sun, May 23, 2021 6:00 PM',
    href: 'https://www.stagops.com/eventypes/spring-offensive-13',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=Spring%20Offensive%2013&dates=20210522T110000Z/20210523T220000Z',
  },
  {
    title: 'STAGHUNT 2021',
    date: 'Fri, Apr 23, 2021 4:00 PM – Sun, Apr 25, 2021 5:00 PM',
    address: 'TOLCOM',
    map: 'http://maps.google.com?q=1043%20Burt%20Hill%20Road%20Tolland,%20MA,%2001034%20United%20States',
    href: 'https://www.stagops.com/eventypes/staghunt-2021',
  },
  {
    title: 'Operation Clawhammer 2',
    date: 'Saturday, June 27, 2020 · 7:00 AM – 5:00 PM',
    address: 'Harris Farm Airsoft Field',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1591039889808-60YJDH24MXYY7K32K538/03+clawhammer+2+event+banner.png',
    href: 'https://www.stagops.com/eventypes/clawhammer-2',
  },
]

export default function EventTypes() {
  useEffect(() => {
    document.title = 'Event Types — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  return <main className="event-types-page">
    <section className="event-types-hero">
      <h2>EVENT TYPES</h2>
    </section>
    {eventTypeSections.map((type) => (
      <section className="event-type-band" key={type.slug}>
        <article className="type">
          <img src={type.image} alt={type.title} />
          <div>
            <h2>{type.title}</h2>
            {type.paragraphs.map((text, index) => (
              <p key={index} className="preserve-lines">{text}</p>
            ))}
          </div>
        </article>
      </section>
    ))}
    <section className="event-types-archive">
      <div className="event-types-archive-inner">
        {legacyEventList.map((ev) => (
          <article className="legacy-event-item" key={ev.title}>
            {ev.image && <a href={ev.href} target="_blank" rel="noreferrer"><img src={ev.image} alt={ev.title} /></a>}
            <div>
              <h3><a href={ev.href} target="_blank" rel="noreferrer">{ev.title}</a></h3>
              <p className="legacy-event-meta">{ev.date}</p>
              {ev.address && <p className="legacy-event-meta">{ev.address}{ev.map && <> (<a href={ev.map} target="_blank" rel="noreferrer">map</a>)</>}</p>}
              <p className="legacy-event-links">
                {ev.gcal && <a href={ev.gcal} target="_blank" rel="noreferrer">Google Calendar</a>}
                <a href={ev.href} target="_blank" rel="noreferrer">View Event &rarr;</a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  </main>
}
