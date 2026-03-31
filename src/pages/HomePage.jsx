import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import FeatureCard from '../components/FeatureCard'
import { fetchCats } from '../services/catApi'
import './HomePage.css'

/* Accent colours for feature cards */
const CARD_ACCENTS = {
  gallery:    'var(--terracotta)',
  history:    'var(--gold)',
  favourites: 'var(--orange)',
}

/* Fires once when element enters viewport, then disconnects */
function useOnceVisible(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

export default function HomePage() {
  const [statsRef, statsVisible] = useOnceVisible(0.2)
  const [cardsRef, cardsVisible] = useOnceVisible(0.1)
  const [catOfDay, setCatOfDay] = useState(null)

  useEffect(() => {
    fetchCats(1).then(([cat]) => { if (cat) setCatOfDay(cat.url) }).catch(() => {})
  }, [])

  return (
    <main>

      {/* ── Hero ── */}
      <section className="hero">
        {/* Floating paw pattern */}
        <div className="hero__bg-pattern" aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="hero__paw">🐾</span>
          ))}
        </div>

        {/* Warm gradient orbs */}
        <div className="hero__orb hero__orb--1" aria-hidden="true" />
        <div className="hero__orb hero__orb--2" aria-hidden="true" />
        <div className="hero__orb hero__orb--3" aria-hidden="true" />

        <div className="container hero__content">
          {/* Left: text */}
          <div className="hero__text">
            <span className="hero__eyebrow">
              <span className="hero__eyebrow-paw" aria-hidden="true">🐾</span>
              Welcome to
            </span>
            <h1 className="hero__title display-heading">Cat Lab</h1>
            <p className="hero__subtitle">
              Explore thousands of years of cat history, browse adorable live photos,
              and let AI dream up a name for your next favourite feline.
            </p>
            <div className="hero__actions">
              <Link to="/gallery" className="btn btn-primary">Browse Gallery</Link>
              <Link to="/history" className="btn btn-secondary">Read History</Link>
            </div>
          </div>

          {/* Right: glassmorphism showcase card */}
          <div className="hero__showcase" aria-hidden="true">
            <div className="hero__showcase-card">
              <div className="hero__showcase-label">Cat of the Day</div>
              {catOfDay ? (
                <img
                  src={catOfDay}
                  alt="A random cat"
                  className="hero__showcase-photo"
                />
              ) : (
                <div className="hero__showcase-emoji">🐈</div>
              )}
              <div className="hero__showcase-tag">✨ 10,000 years of history</div>
            </div>
            <span className="hero__showcase-bg-paw">🐾</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll-indicator" aria-hidden="true">
          <span className="hero__scroll-chevron" />
        </div>
      </section>

      {/* Wave divider */}
      <div className="wave-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,32 C240,48 480,0 720,16 C960,32 1200,48 1440,24 L1440,48 L0,48 Z"
            fill="var(--cream-mid)"
          />
        </svg>
      </div>

      {/* ── Stats strip ── */}
      <section
        ref={statsRef}
        className={`stats${statsVisible ? ' stats--visible' : ''}`}
      >
        <div className="container stats__grid">
          <div className="stats__item">
            <span className="stats__number">10,000</span>
            <span className="stats__unit">years</span>
            <span className="stats__label">of cat history</span>
          </div>
          <div className="stats__divider" aria-hidden="true" />
          <div className="stats__item">
            <span className="stats__number">Hundreds</span>
            <span className="stats__unit">of photos</span>
            <span className="stats__label">live from The Cat API</span>
          </div>
          <div className="stats__divider" aria-hidden="true" />
          <div className="stats__item">
            <span className="stats__number">∞</span>
            <span className="stats__unit">AI names</span>
            <span className="stats__label">for your next cat</span>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features">
        <div className="container">
          <div className="features__header">
            <h2 className="section-heading features__title">Everything about cats</h2>
            <p className="features__subtitle">Three ways to feed your cat obsession</p>
          </div>
          <div ref={cardsRef} className="features__grid">
            <FeatureCard
              icon="📸"
              title="Cat Gallery"
              description="Browse hundreds of live cat photos pulled fresh from The Cat API. Load more whenever you're ready — the cats never run out."
              to="/gallery"
              accent={CARD_ACCENTS.gallery}
              className={cardsVisible ? 'feature-card--visible' : ''}
              style={{ '--card-delay': '0s' }}
            />
            <FeatureCard
              icon="🏺"
              title="Cat History"
              description="From ancient Egypt to internet memes, trace the 10,000-year journey of cats from wild hunters to beloved companions."
              to="/history"
              accent={CARD_ACCENTS.history}
              className={cardsVisible ? 'feature-card--visible' : ''}
              style={{ '--card-delay': '0.1s' }}
            />
            <FeatureCard
              icon="❤️"
              title="My Favourites"
              description="Heart the cats you love and they're saved right in your browser. Your curated collection is always just one click away."
              to="/favourites"
              accent={CARD_ACCENTS.favourites}
              className={cardsVisible ? 'feature-card--visible' : ''}
              style={{ '--card-delay': '0.2s' }}
            />
          </div>
        </div>
      </section>

      {/* ── Fun fact strip ── */}
      <section className="funfact">
        <div className="funfact__texture" aria-hidden="true" />
        <div className="container funfact__inner">
          <span className="funfact__icon">🐾</span>
          <p className="funfact__text">
            <strong>Fun fact:</strong> Cats have been living with humans for over 10,000 years —
            and they've barely changed. They domesticated <em>us</em>.
          </p>
          <Link to="/history" className="funfact__link">
            Learn more →
          </Link>
        </div>
        <span className="funfact__bg-paw" aria-hidden="true">🐾</span>
      </section>

    </main>
  )
}
