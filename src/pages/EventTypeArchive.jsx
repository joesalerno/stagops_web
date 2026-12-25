import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page } from '../site'

const archivedEventTypes = [
  {
    slug: 'midsummer-nightmare-4',
    title: 'Midsummer Nightmare: 4',
    date: 'Friday, August 20, 2021, 4:00 PM – Sunday, August 22, 2021, 12:00 PM',
    shortDate: 'August 20',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=Midsummer%20Nightmare%3A%204&dates=20210820T200000Z/20210822T160000Z',
    body: [
      'JTF: SHEPHERD returns to Hambatu’s Gokuri province to deal with the Hambatu Armed Rebel Alliance (HARM) as they attempt to disrupt the global supply of critical aerospace and technological materials in an effort to turn the tide in their civil war against the weakened Hambatu Government. Depart from civilization at 6pm friday, ruck up to the mountain hideout, explore varied terrain, live in a massive, multi-tiered replica mountain firebase, Drink tea with the locals, celebrate the annual “YEET” festival, do battle at all hours of the night and day against a dangerous foe that melts into and out of the terrain at will.',
      'Get your updates here-\nhttps://www.facebook.com/events/201852408326641',
    ],
  },
  {
    slug: 'clawhammer-3-shattered-idols',
    title: 'CLAWHAMMER 3: SHATTERED IDOLS',
    date: 'Saturday, June 26, 2021 · 7:30 AM – 5:00 PM',
    shortDate: 'June 26',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=CLAWHAMMER%203%3A%20SHATTERED%20IDOLS&dates=20210626T113000Z/20210626T210000Z',
    body: [
      'Following the brutal advance of the Federales into Granja province last summer, and the destruction of priceless artifacts in the ensuing battle, popular opinion has worked against the San Petheo government. International observers and archeologists have entered the province and peacekeeping missions are challenged. Will the Viboro regain strength? Will the Federales push back the insurgency? Your actions decide the fates in the San Petheo civil war!',
      'Get your updates here-\nhttps://www.facebook.com/events/480509012930968',
    ],
  },
  {
    slug: 'spring-offensive-13',
    title: 'Spring Offensive 13',
    date: 'Sat, May 22, 2021 7:00 AM – Sun, May 23, 2021 6:00 PM',
    shortDate: 'May 22',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=Spring%20Offensive%2013&dates=20210522T110000Z/20210523T220000Z',
    body: [
      'Bagritznia smolders after a long, dark winter. Ravaged by plague, infrastructure wrecked by Agent Zed’s ZEDBOIS’ October 2020 boogaloo, and a tired population growing increasingly distrustful of each other- and the international occupation forces of Atlas Global Partners and JTF: Lantern.',
      'Will power be restored? Will unrest be quelled? Will the locals succumb to the pandemic? \nYour actions in epic battles and special missions will decide their fates!',
      'Get your updates below-\nFacebook event-\nhttps://fb.me/e/1Khujt6h9',
      '(Warnorder and discussion)',
    ],
  },
  {
    slug: 'staghunt-2021',
    title: 'STAGHUNT 2021',
    date: 'Fri, Apr 23, 2021 4:00 PM – Sun, Apr 25, 2021 5:00 PM',
    shortDate: 'April 23',
    address: 'TOLCOM',
    map: 'http://maps.google.com?q=1043%20Burt%20Hill%20Road%20Tolland,%20MA,%2001034%20United%20States',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=STAGHUNT%202021&dates=20210423T200000Z/20210425T210000Z&location=1043%20Burt%20Hill%20Road%2C%20Tolland%2C%20MA%2C%2001034%2C%20United%20States',
    body: [
      'CHILLSIM training- No Try hard, drill sergeant headgames, but Military, tactical, and Airsofter trainers give you useful insight in core lessons that any player can use. For new players and old, teams and individuals. Courses rotate every 2-3 hours, with 25% classroom/theory, and 75% practical application. Courses include (subject to change*)',
      '01- Accuracy and range, weapon cleaning/zero-setting\n*02- Warrior mindset/Stress-proofing- Nervous system hacks to maximize your performance and drills to harden those skills.\n03- Unit tactics- forming, communicating, and using groups to your advantage.\n04- Contact!- Unit tactics to create, execute, avoid, and survive ambushes.\n*05- FLOW- Advanced unit tactics to impose order on chaos, or flow among the battlefield as needed.\n*06- Low Light, No Light- a course for all players, with and without night vision.',
      '*- Starred classes once complete are eligible for skill tabs.',
      'But Why?\nFor less than the cost of most ops, you can spend one weekend of camping, learning, and shooting to make every single event you ever play better, more intense, more effective, and more rewarding. Not on a team? This is the single best team building exercise possible, and if you don’t have a team, you will be much better positioned to start or join one. Have a team? Use this weekend to grow skills that only the group can work, build your SOPs, and learn to flow together for every op you attend going forward.',
      'Get your updates and join the discussion here-\nhttps://www.facebook.com/events/214605860119566\nhttps://www.neasg.org/upcoming-events/24023-ma-tolcom-staghunt-2021-a.html (<- warnorder/packlist posted here)',
    ],
  },
  {
    slug: 'clawhammer-2',
    title: 'Operation Clawhammer 2',
    date: 'Saturday, June 27, 2020 · 7:00 AM – 5:00 PM',
    shortDate: 'June 27',
    address: 'Harris Farm Airsoft Field',
    map: 'http://maps.google.com?q=280%20Buzzell%20Road%20Dayton,%20ME,%2004005%20United%20States',
    gcal: 'http://www.google.com/calendar/event?action=TEMPLATE&text=Operation%20Clawhammer%202&dates=20200627T110000Z/20200627T210000Z&location=280%20Buzzell%20Road%2C%20Dayton%2C%20ME%2C%2004005%2C%20United%20States',
    body: [
      '2018-\nThe Island nation of San Petheo is wracked by revolution, with the Viboro rebels taking over the Granja province and executing Governor DeValtos. Unable to affect change, the San Petheo National Guard (Los Griffones) surround the province with an embargo, though the Viboro are able to sustain themselves with international sales of Covfefe beans.',
      '2020-\nA new strong Nationalist government has taken the capital in elections and vows to bring the Granja fields back into the San Petheo economy, and take the Viboro to justice.',
      'Tickets: https://clawhammer2.bpt.me',
      'WARNORDER (What you need to know and bring) is here (updates pending) https://www.neasg.org/upcoming-events/23917-harris-clawhammer-2-a.html',
      'Facebook event: https://www.facebook.com/events/2723762404367303/',
      'Stay tuned for more information!',
    ],
  },
]

export default function EventTypeArchive() {
  const { slug } = useParams()
  const index = archivedEventTypes.findIndex((item) => item.slug === slug)
  const event = archivedEventTypes[index]

  useEffect(() => {
    document.title = event ? `${event.title} — STAGOPS` : 'STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [event])

  if (!event) return <Page title="Event not found" light />

  const previous = index < archivedEventTypes.length - 1 ? archivedEventTypes[index + 1] : null
  const next = index > 0 ? archivedEventTypes[index - 1] : null

  return <Page title={null} light className="eventype-detail-page">
    <div className="eventype-detail">
      <p className="eventype-back"><Link to="/eventypes">&larr; Back to All Events</Link></p>
      <article className="eventype-article">
        <div className="eventype-meta-col">
          <h1>{event.title}</h1>
          <p className="eventype-date">{event.date}</p>
          {event.address && <p className="eventype-address">{event.address}{event.map && <> (<a href={event.map} target="_blank" rel="noreferrer">map</a>)</>}</p>}
          {event.gcal && <p className="eventype-gcal"><a href={event.gcal} target="_blank" rel="noreferrer">Google Calendar</a></p>}
        </div>
        <div className="eventype-body-col">
          {event.body.map((paragraph, i) => <p key={i} className="preserve-lines">{paragraph}</p>)}
        </div>
      </article>
      <nav className="archive-pagination" aria-label="Event navigation">
        {previous ? <Link to={`/eventypes/${previous.slug}`}>&larr; Previous: {previous.title}</Link> : <span />}
        {next ? <Link to={`/eventypes/${next.slug}`}>Next: {next.title} &rarr;</Link> : <span />}
      </nav>
    </div>
  </Page>
}
