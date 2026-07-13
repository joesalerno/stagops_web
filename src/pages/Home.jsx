import { events } from '../content/events'
import { Signup } from '../site'

export default function Home() {
  return <main>
    <section className="home-media">
      <img src="https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/c6c148a3-e66e-4458-88da-554b328e1f78/42256239_310878109696775_4170875266932932608_n.jpg?format=1500w" alt="STAGOPS event" />
    </section>

    <section className="home-media video">
      <img src="https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1615806023310-EILFA2N7O4S1U0UC0MTT/Untitled-1.jpg?format=1500w" alt="STAGOPS" />
    </section>

    <section className="home-copy">
      <h1>2026 Events
      </h1>
      {events.map((event) => <p key={event.slug}>
        <strong>{event.title}
        </strong> - {event.date} - {event.location}, {event.region}
      </p>)}
      <Signup />
    </section>

  </main>
}
