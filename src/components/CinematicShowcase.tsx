import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../utils/imageUrl'
import './cinematicShowcase.css'

type CinematicShowcaseProps = {
  variant?: 'studio' | 'restaurant'
}

export default function CinematicShowcase({ variant = 'studio' }: CinematicShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const isRestaurant = variant === 'restaurant'
  const backgroundPhoto = isRestaurant
    ? 'photo-1414235077428-338989a2e8c0'
    : 'photo-1497366754035-f200968a6e72'

  useEffect(() => {
    const section = sectionRef.current
    const stage = section?.querySelector<HTMLElement>('.cinematic-stage')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!section || !stage || reducedMotion.matches) return

    const activeSection: HTMLElement = section
    const activeStage: HTMLElement = stage
    let frame = 0

    function updateCamera() {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const sectionTop = activeSection.getBoundingClientRect().top
        const scrollDistance = Math.max(1, activeSection.offsetHeight - window.innerHeight)
        const progress = Math.min(1, Math.max(0, -sectionTop / scrollDistance))
        const zoomInProgress = Math.min(progress / 0.58, 1)
        const zoomOutProgress = Math.max((progress - 0.58) / 0.42, 0)
        const scale = progress < 0.58
          ? 1.02 + zoomInProgress * 0.22
          : 1.24 - zoomOutProgress * 0.12
        const orbit = Math.sin(progress * Math.PI)
        const revealProgress = Math.min(1, Math.max(0, (progress - 0.18) / 0.66))
        const dishReveal = revealProgress * revealProgress * (3 - 2 * revealProgress)

        activeStage.style.setProperty('--camera-progress', progress.toFixed(3))
        activeStage.style.setProperty('--camera-scale', scale.toFixed(3))
        activeStage.style.setProperty('--camera-x', `${(orbit * 1.8).toFixed(2)}%`)
        activeStage.style.setProperty('--camera-y', `${(-orbit * 1.1).toFixed(2)}%`)
        activeStage.style.setProperty('--camera-tilt', `${(orbit * 0.35).toFixed(2)}deg`)
        activeStage.style.setProperty('--dish-reveal', dishReveal.toFixed(3))
        activeStage.style.setProperty('--dish-scale', (1.14 - dishReveal * 0.1).toFixed(3))
        activeStage.style.setProperty('--room-blur', `${(dishReveal * 2).toFixed(2)}px`)
      })
    }

    updateCamera()
    window.addEventListener('scroll', updateCamera, { passive: true })
    window.addEventListener('resize', updateCamera)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateCamera)
      window.removeEventListener('resize', updateCamera)
    }
  }, [])

  return (
    <section
      className="cinematic-section"
      ref={sectionRef}
      aria-labelledby="cinematic-heading"
    >
      <div className={`cinematic-stage${isRestaurant ? ' cinematic-stage--restaurant' : ''}`}>
        <img
          className="cinematic-image"
          src={imageUrl(backgroundPhoto)}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        {isRestaurant && (
          <img
            className="cinematic-dish"
            src={imageUrl('photo-1473093295043-cdd812d0e601')}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="cinematic-shade" aria-hidden="true" />
        <div className="cinematic-copy">
          {isRestaurant ? (
            <>
              <p className="cinematic-eyebrow">Ember &amp; Vine · Signature dish</p>
              <h2 id="cinematic-heading">An evening made to savor.</h2>
              <p>A signature plate, prepared with care and meant to be enjoyed slowly.</p>
              <Link className="cinematic-link" to="#menu">Discover the menu <span aria-hidden="true">→</span></Link>
              <span className="cinematic-scroll-cue">Scroll to savor</span>
            </>
          ) : (
            <>
              <p className="cinematic-eyebrow">JamsDevLocal · Digital experiences</p>
              <h2 id="cinematic-heading">A little room for big ideas.</h2>
              <p>Distinctive websites, thoughtfully shaped around the businesses they serve.</p>
              <Link className="cinematic-link" to="/demos">Explore the showcase <span aria-hidden="true">→</span></Link>
              <span className="cinematic-scroll-cue">Scroll to explore</span>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
