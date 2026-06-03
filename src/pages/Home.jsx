import Hero from '../components/Hero'
import Features from '../components/Features'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <>
      <Hero />
      <Features />

      <section id="about" className="about">
        <div className="about__inner">
          <div className="about__content">
            <span className="about__eyebrow">Why Rakshak</span>
            <h2 className="about__title">
              Cyber resilience that keeps care delivery running
            </h2>
            <p className="about__text">
              Healthcare organizations face 2× more cyberattacks than other
              industries. Rakshak was designed by security engineers who
              understand clinical operations—from EHR downtime costs to the
              unique risks of connected medical devices.
            </p>
            <ul className="about__list">
              <li>Zero-trust architecture for hospital networks</li>
              <li>Integration with Epic, Cerner, and major EHR platforms</li>
              <li>Vendor risk management for business associates</li>
            </ul>
            <Link to="/register" className="about__cta">
              Request a demo
            </Link>
          </div>
          <div className="about__visual" aria-hidden="true">
            <div className="about__ring about__ring--1" />
            <div className="about__ring about__ring--2" />
            <div className="about__shield">
              <svg viewBox="0 0 120 140" fill="none">
                <path
                  d="M60 8L12 28v36c0 32 20.4 61.7 48 68.8C87.6 125.7 108 96 108 64V28L60 8z"
                  stroke="url(#about-grad)"
                  strokeWidth="3"
                  fill="rgba(34, 211, 238, 0.05)"
                />
                <defs>
                  <linearGradient id="about-grad" x1="12" y1="8" x2="108" y2="132">
                    <stop stopColor="#06b6d4" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="cta-banner">
        <div className="cta-banner__inner">
          <h2 className="cta-banner__title">Ready to secure your health system?</h2>
          <p className="cta-banner__text">
            Join hospitals nationwide protecting patient data with Rakshak.
          </p>
          <div className="cta-banner__actions">
            <Link to="/register" className="cta-banner__btn cta-banner__btn--primary">
              Create account
            </Link>
            <Link to="/login" className="cta-banner__btn cta-banner__btn--ghost">
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
