import { useEffect } from 'react'

const teamMembers = [
  {
    name: 'STAGOPS Founder & Owner, Cobalt',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/7a4ff5a7-5583-414a-ab82-97ec1437fa8f/cobaltfor+dot+com.jpg?format=1500w',
    content: <>
      A frequent contributor to Airsoftohio.com &amp; NEASG.org, Assisted in designing layouts, design, rulsets and or staffing several fields/event producers in the northeast US; <a href="https://www.facebook.com/IROPS/" target="_blank" rel="noreferrer">Founded IROPS- 2005</a>; Event producer since 2006; Admin: NEASG.org 2009-2022; Occasionally known as <a href="https://www.facebook.com/theairsoftguru" target="_blank" rel="noreferrer">&ldquo;The Airsoft Guru&rdquo;</a>- 2011-present; <a href="https://www.youtube.com/watch?v=GzfByDGufSY" target="_blank" rel="noreferrer">Advisor &amp; OPFOR- Blacksheep Milsim</a>, 2011-2012; Staff Writer, Airsoft Insider magazine (2013-2017), Founder STAGOPS, 2014.
    </>,
  },
  {
    name: 'Bigfoot- Admin',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/6597942a-0799-4ba6-b9cf-676f83395550/bigfoot+for+dotcom.jpg?format=1500w',
    content: 'Played airsoft since 2007, STAGOPS staff since 2016, STAGOPS Admin Since 2018, and a member of IROPS since 2019. He is a rock solid presence on the field and behind the scenes and builds, innovates, designs various processes, gadgets, props and widgets for STAGOPS and the wider community as Bigfoot Design.',
  },
  {
    name: 'Samson/Orange Cats Studios (OCS)- Media',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/9d38ec13-10f7-452f-af5d-f3969cf97dae/samson+for+dotcom.jpg?format=1500w',
    content: <>
      Samson has been playing airsoft since 2017, attending STAGOPS events with NUAD since 2017, A member of STAGOPS Redteam since 2021, a United States Marine Corps Combat Marskmanship Coach and overall media maven, wearing many hats throughout production of each event.
      <br />
      (<a href="https://www.youtube.com/@orangecatstudios57" target="_blank" rel="noreferrer">See his work here)</a>
    </>,
  },
  {
    name: 'STAGOPS- REDTEAM',
    image: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/f58fb1cd-05b3-4545-a501-3f31ec59d3f0/RT+for+dot+com.jpg?format=1500w',
    content: 'A group of airsofters with backgrounds in military, intelligence, first responder, and the civilian world who prepare months in advance of each event to portray actors and OPFOR in realistic scenarios to challenge players and add sauce to our events.',
  },
]

export default function About() {
  useEffect(() => {
    document.title = 'ABOUT — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  return <main className="about-page">
    <section className="about-hero">
      <h1>Strategic &amp; Tactical Adventure Gaming Operations</h1>
    </section>
    <section className="about-body">
      <div className="about-inner">
        <p className="about-intro">
          Since 2006 (as Cobalt &amp; IROPS first, then after 2014 as STAGOPS) through word of mouth and solid games, we have consistently attracted players from across the US, and as of 2017, North America, Europe, South America, and the Australian/South Pacific rim.
        </p>
        <div className="about-team">
          {teamMembers.map(({ name, image, content }) => (
            <article className="about-member" key={name}>
              <img src={image} alt={name} />
              <div>
                <h2>{name}</h2>
                <p>{content}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </main>
}
