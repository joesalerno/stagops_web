import { useCallback, useEffect, useState } from 'react'
import { TinaContent, useTinaDocument } from '../content/tina'

const carouselImages = Object.entries(import.meta.glob('../assets/home-carousel/*.{jpg,jpeg,png,webp,gif}', {
  eager: true,
  import: 'default',
  query: '?url',
})).sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true })).map(([, url]) => url)

const fallbackHome = {
  title: '2026 Events',
  slides: carouselImages,
  videoUrl: 'https://www.youtube.com/embed/vG2CCy3VdTQ',
  videoPoster: 'https://images.squarespace-cdn.com/content/v1/5ecd8db0e349354c54c70bce/1615806023310-EILFA2N7O4S1U0UC0MTT/Untitled-1.jpg?format=1500w',
}

function FallbackEvents() {
  return <>
    <p><strong>Staghunt 2026-</strong> (APRIL 24-26- Advanced Action Sports Milsim Park, Granville MA)</p>
    <p><strong>Spring Offensive 18</strong> - MAY 29-31- Advanced Action Sports Milsim Park, Granville MA.</p>
    <p><strong>Clawhammer 8</strong> - JUNE 27, Harris Farm Airsoft, Dayton ME</p>
    <p><strong>Midsummer Nightmare 9</strong> - AUGUST 21-23, Delta Action Sports, Rindge NH</p>
    <p><strong>Autumn Justice 19</strong> - OCTOBER 16-18- Advanced Action Sports Milsim Park, Granville MA</p>
    <p><em>OP Radiant Dawn</em> - <em>invite only</em>, November 21- Advanced Action Sports Milsim Park, Granville MA</p>
  </>
}

export default function Home() {
  const page = useTinaDocument('page', 'home.md', fallbackHome)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [previousSlide, setPreviousSlide] = useState(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [isVideoReady, setIsVideoReady] = useState(false)

  useEffect(() => {
    if (previousSlide === null) return undefined
    const timer = window.setTimeout(() => setPreviousSlide(null), 450)
    return () => window.clearTimeout(timer)
  }, [previousSlide])

  const slideImages = page.slides?.length ? page.slides : carouselImages
  const currentImageIndex = slideImages.length ? currentSlide % slideImages.length : 0

  const showSlide = useCallback((slide) => {
    if (slideImages.length === 0) return
    const nextSlide = (slide + slideImages.length) % slideImages.length
    setPreviousSlide(currentImageIndex)
    setCurrentSlide(nextSlide)
  }, [currentImageIndex, slideImages])

  useEffect(() => {
    if (slideImages.length < 2) return undefined
    const timer = window.setInterval(() => showSlide(currentImageIndex + 1), 5000)
    return () => window.clearInterval(timer)
  }, [currentImageIndex, showSlide, slideImages.length])

  const image = slideImages[currentImageIndex]
  const videoUrl = page.videoUrl ? `${page.videoUrl}${page.videoUrl.includes('?') ? '&' : '?'}autoplay=1` : ''

  return <main className="home-main">
    <section className="home-media">
      <div className="home-carousel" aria-label="STAGOPS event photos">
        <div className="home-carousel-stage">
          {previousSlide !== null && <img key={`previous-${previousSlide}`} className="carousel-image is-previous" src={slideImages[previousSlide]} alt="" aria-hidden="true" />}
          {image && <img key={`current-${currentImageIndex}`} className="carousel-image is-current" src={image} alt={`STAGOPS event, slide ${currentImageIndex + 1}`} />}
          {slideImages.length > 1 && <>
            <button className="carousel-arrow previous" type="button" aria-label="Previous Slide" onClick={() => showSlide(currentImageIndex - 1)}>&lsaquo;</button>
            <button className="carousel-arrow next" type="button" aria-label="Next Slide" onClick={() => showSlide(currentImageIndex + 1)}>&rsaquo;</button>
          </>}
        </div>
      </div>
    </section>

    <section className="home-video-section">
      <div className={`home-video${isVideoPlaying ? ' is-playing' : ''}${isVideoReady ? ' is-ready' : ''}`} aria-label="STAGOPS intro video">
        <button className="intro-video-trigger" type="button" onClick={() => setIsVideoPlaying(true)} aria-label="Play STAGOPS intro video">
          <img className="intro-video-poster" src={page.videoPoster || fallbackHome.videoPoster} alt="" />
          <span className="intro-video-shade" aria-hidden="true" />
          <span className="intro-video-icon" aria-hidden="true" />
        </button>
        {isVideoPlaying && <iframe
          className="intro-video-frame"
          src={videoUrl}
          title="STAGOPS intro video"
          allow="autoplay; fullscreen"
          allowFullScreen
          onLoad={() => setIsVideoReady(true)}
        />}
      </div>
    </section>

    <section className="home-copy">
      <div className="home-copy-inner">
        <h2>{page.title}</h2>
        <TinaContent content={page.body} fallback={<FallbackEvents />} />
      </div>
    </section>

  </main>
}
