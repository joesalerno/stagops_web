import { useCallback, useEffect, useState } from 'react'
import { events } from '../content/events'

const carouselImages = Object.entries(import.meta.glob('../assets/home-carousel/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
  query: '?url',
})).sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true })).map(([, url]) => url)

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [previousSlide, setPreviousSlide] = useState(null)
  const [loadedImages, setLoadedImages] = useState(() => new Set())
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [isVideoReady, setIsVideoReady] = useState(false)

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

  useEffect(() => {
    if (previousSlide === null) return undefined

    const timer = window.setTimeout(() => setPreviousSlide(null), 450)
    return () => window.clearTimeout(timer)
  }, [previousSlide])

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

    <section className={`home-video${isVideoPlaying ? ' is-playing' : ''}${isVideoReady ? ' is-ready' : ''}`} aria-label="STAGOPS intro video">
      <button className="intro-video-trigger" type="button" onClick={() => setIsVideoPlaying(true)} aria-label="Play STAGOPS intro video">
        <img className="intro-video-poster" src="https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1615806023310-EILFA2N7O4S1U0UC0MTT/Untitled-1.jpg?format=1500w" alt="" />
        <span className="intro-video-shade" aria-hidden="true" />
        <span className="intro-video-icon" aria-hidden="true" />
      </button>
      {isVideoPlaying && <iframe
        className="intro-video-frame"
        src="https://www.youtube.com/embed/vG2CCy3VdTQ?autoplay=1"
        title="STAGOPS intro video"
        allow="autoplay; fullscreen"
        allowFullScreen
        onLoad={() => setIsVideoReady(true)}
      />}
    </section>

    <section className="home-copy">
      <h1>2026 Events
      </h1>
      {events.map((event) => <p key={event.slug}>
        <strong>{event.title}
        </strong> - {event.date} - {event.location}, {event.region}
      </p>)}
    </section>

  </main>
}
