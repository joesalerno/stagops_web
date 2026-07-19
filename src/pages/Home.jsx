import { useCallback, useEffect, useState } from 'react'
import { events } from '../content/events'
import { Signup } from '../site'

const carouselImages = Object.entries(import.meta.glob('../assets/home-carousel/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
  query: '?url',
})).sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true })).map(([, url]) => url)

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [previousSlide, setPreviousSlide] = useState(null)
  const [loadedImages, setLoadedImages] = useState(() => new Set())

  useEffect(() => {
    carouselImages.forEach((src) => {
      const image = new Image()
      image.src = src
      image.onload = () => setLoadedImages((loaded) => {
        if (loaded.has(src)) return loaded
        return new Set(loaded).add(src)
      })
    })
  }, [])

  const showSlide = useCallback((slide) => {
    const nextSlide = (slide + carouselImages.length) % carouselImages.length
    if (!loadedImages.has(carouselImages[nextSlide])) return

    setPreviousSlide(currentSlide)
    setCurrentSlide(nextSlide)
  }, [currentSlide, loadedImages])

  useEffect(() => {
    if (carouselImages.length < 2) return undefined

    const timer = window.setInterval(() => {
      showSlide(currentSlide + 1)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [currentSlide, showSlide])

  const image = carouselImages[currentSlide]

  return <main>
    <section className="home-media">
      <div className="home-carousel" aria-label="STAGOPS event photos">
        <div className="home-carousel-stage">
          {previousSlide !== null && previousSlide !== currentSlide && <img className="carousel-image is-previous" src={carouselImages[previousSlide]} alt="" aria-hidden="true" />}
          {image && <img key={currentSlide} className="carousel-image is-current" src={image} alt={`STAGOPS event, slide ${currentSlide + 1}`} onLoad={() => setLoadedImages((loaded) => loaded.has(image) ? loaded : new Set(loaded).add(image))} />}
          {carouselImages.length > 1 && <>
            <button className="carousel-arrow previous" type="button" aria-label="Previous Slide" onClick={() => showSlide(currentSlide - 1)}>&lsaquo;</button>
            <button className="carousel-arrow next" type="button" aria-label="Next Slide" onClick={() => showSlide(currentSlide + 1)}>&rsaquo;</button>
          </>}
        </div>
      </div>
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
