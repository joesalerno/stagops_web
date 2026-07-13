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
  const [outgoingSlide, setOutgoingSlide] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [hasTransitioned, setHasTransitioned] = useState(false)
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
    if (isTransitioning || !loadedImages.has(carouselImages[nextSlide])) return

    setOutgoingSlide(currentSlide)
    setCurrentSlide(nextSlide)
    setHasTransitioned(true)
    setIsTransitioning(true)
  }, [currentSlide, isTransitioning, loadedImages])

  useEffect(() => {
    if (!isPlaying || carouselImages.length < 2) return undefined

    const timer = window.setInterval(() => {
      showSlide(currentSlide + 1)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [currentSlide, isPlaying, showSlide])

  useEffect(() => {
    if (!isTransitioning) return undefined

    const timer = window.setTimeout(() => {
      setOutgoingSlide(null)
      setIsTransitioning(false)
    }, 550)

    return () => window.clearTimeout(timer)
  }, [isTransitioning])

  const image = carouselImages[currentSlide]

  return <main>
    <section className="home-media">
      <div className="home-carousel" aria-label="STAGOPS event photos">
        <div className="home-carousel-stage">
          {outgoingSlide !== null && <img className="carousel-image is-leaving" src={carouselImages[outgoingSlide]} alt="" />}
          {image && <img key={currentSlide} className={`carousel-image is-current${hasTransitioned ? ' is-entering' : ''}`} src={image} alt={`STAGOPS event, slide ${currentSlide + 1}`} onLoad={() => setLoadedImages((loaded) => loaded.has(image) ? loaded : new Set(loaded).add(image))} />}
          {carouselImages.length > 1 && <>
            <button className="carousel-arrow previous" type="button" aria-label="Previous Slide" onClick={() => showSlide(currentSlide - 1)}>&lsaquo;</button>
            <button className="carousel-arrow next" type="button" aria-label="Next Slide" onClick={() => showSlide(currentSlide + 1)}>&rsaquo;</button>
          </>}
        </div>
        {carouselImages.length > 1 && <button className="carousel-play" type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>}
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
