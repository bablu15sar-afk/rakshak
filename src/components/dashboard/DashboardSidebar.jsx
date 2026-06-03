import { NavLink, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../../firebase/config'
import './DashboardSidebar.css'

const navItems = [
  {
    to: '/dashboard',
    end: true,
    label: 'Overview',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    to: '/dashboard',
    label: 'Threats',
    disabled: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    to: '/dashboard/devices',
    label: 'Devices',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    to: '/dashboard',
    label: 'Compliance',
    disabled: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    to: '/dashboard',
    label: 'Reports',
    disabled: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
]

function DashboardSidebar() {
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      navigate('/login')
    } catch {
      navigate('/')
    }
  }

  return (
    <aside className="dash-sidebar">
      <div className="dash-sidebar__brand">
        <span className="dash-sidebar__logo" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path
              d="M16 2L4 8v8c0 7.2 5.1 13.9 12 15.5C23 29.9 28 23.2 28 16V8L16 2z"
              fill="url(#dash-shield)"
            />
            <defs>
              <linearGradient id="dash-shield" x1="4" y1="2" x2="28" y2="26">
                <stop stopColor="#0078d4" />
                <stop offset="1" stopColor="#00bcf2" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <div>
          <span className="dash-sidebar__name">Rakshak</span>
          <span className="dash-sidebar__tag">Security Center</span>
        </div>
      </div>

      <nav className="dash-sidebar__nav" aria-label="Dashboard navigation">
        {navItems.map((item) =>
          item.disabled ? (
            <span key={item.label} className="dash-sidebar__link dash-sidebar__link--disabled">
              {item.icon}
              {item.label}
            </span>
          ) : (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `dash-sidebar__link${isActive ? ' dash-sidebar__link--active' : ''}`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ),
        )}
      </nav>

      <div className="dash-sidebar__footer">
        <button type="button" className="dash-sidebar__link" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <path d="M9 22V12h6v10" />
          </svg>
          Public site
        </button>
        <button type="button" className="dash-sidebar__link dash-sidebar__link--signout" onClick={handleSignOut}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          Sign out
        </button>
      </div>
    </aside>
  )
}

export default DashboardSidebar
