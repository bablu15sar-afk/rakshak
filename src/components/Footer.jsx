import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo-link">
            <span className="footer__logo" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 2L4 8v8c0 7.2 5.1 13.9 12 15.5C23 29.9 28 23.2 28 16V8L16 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="url(#footer-shield)"
                />
                <defs>
                  <linearGradient id="footer-shield" x1="4" y1="2" x2="28" y2="26">
                    <stop stopColor="#06b6d4" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span>Rakshak</span>
          </Link>
          <p className="footer__tagline">
            Hospital-grade cybersecurity for healthcare networks, medical devices,
            and patient data protection.
          </p>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Platform</h3>
          <ul>
            <li><a href="/#features">Threat monitoring</a></li>
            <li><a href="/#features">HIPAA compliance</a></li>
            <li><a href="/#features">Incident response</a></li>
            <li><a href="/#features">Asset inventory</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Company</h3>
          <ul>
            <li><a href="/#about">About us</a></li>
            <li><a href="/#features">Solutions</a></li>
            <li><a href="/#contact">Contact</a></li>
            <li><a href="/login">Client portal</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Legal</h3>
          <ul>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Terms of service</a></li>
            <li><a href="#">Security</a></li>
            <li><a href="#">BAA</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} Rakshak Healthcare Security. All rights reserved.</p>
        <p className="footer__badge">
          <span className="footer__dot" aria-hidden="true" />
          SOC 2 · HIPAA aligned
        </p>
      </div>
    </footer>
  )
}

export default Footer
