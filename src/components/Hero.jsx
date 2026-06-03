import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__pulse" aria-hidden="true" />
          Healthcare cybersecurity platform
        </div>

        <h1 className="hero__title">
          Protect every patient record with{' '}
          <span className="hero__highlight">hospital-grade</span> defense
        </h1>

        <p className="hero__subtitle">
          Rakshak secures clinical networks, IoMT devices, and EHR systems with
          real-time threat detection built for hospitals and health systems.
        </p>

        <div className="hero__cta">
          <Link to="/register" className="hero__btn hero__btn--primary">
            Start free trial
          </Link>
          <Link to="/login" className="hero__btn hero__btn--secondary">
            Sign in to dashboard
          </Link>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">99.9%</span>
            <span className="hero__stat-label">Uptime SLA</span>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-value">&lt;2min</span>
            <span className="hero__stat-label">Mean detection</span>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <span className="hero__stat-value">HIPAA</span>
            <span className="hero__stat-label">Compliant workflows</span>
          </div>
        </div>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <div className="hero__panel">
          <div className="hero__panel-header">
            <span className="hero__panel-dot hero__panel-dot--red" />
            <span className="hero__panel-dot hero__panel-dot--yellow" />
            <span className="hero__panel-dot hero__panel-dot--green" />
            <span className="hero__panel-title">rakshak — security ops</span>
          </div>
          <div className="hero__panel-body">
            <div className="hero__metric">
              <span className="hero__metric-label">Active threats</span>
              <span className="hero__metric-value hero__metric-value--safe">0</span>
            </div>
            <div className="hero__metric">
              <span className="hero__metric-label">Devices monitored</span>
              <span className="hero__metric-value">12,847</span>
            </div>
            <div className="hero__chart">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <span
                  key={i}
                  className="hero__bar"
                  style={{ '--h': `${h}%` }}
                />
              ))}
            </div>
            <div className="hero__log">
              <code>[OK]</code> PHI access audit — all clear
              <br />
              <code>[OK]</code> Medical device segment — encrypted
              <br />
              <code className="hero__log-cyan">[INFO]</code> Last scan 14s ago
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
