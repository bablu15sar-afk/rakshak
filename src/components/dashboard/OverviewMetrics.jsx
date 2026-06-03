import { overviewMetrics } from '../../data/dashboardMockData'
import './OverviewMetrics.css'

const cards = [
  {
    key: 'devices',
    label: 'Total Devices',
    value: overviewMetrics.totalDevices.toLocaleString(),
    sub: 'Across all hospital segments',
    accent: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    key: 'threats',
    label: 'Active Threats',
    value: overviewMetrics.activeThreats,
    sub: 'Requires immediate attention',
    accent: 'danger',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
    ),
  },
  {
    key: 'security',
    label: 'Security Score',
    value: `${overviewMetrics.securityScore}%`,
    sub: 'Posture vs. last 7 days',
    accent: 'success',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    key: 'compliance',
    label: 'Compliance Score',
    value: `${overviewMetrics.complianceScore}%`,
    sub: 'HIPAA & internal policy',
    accent: 'teal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
]

function OverviewMetrics() {
  return (
    <div className="dash-metrics">
      {cards.map((card) => (
        <article key={card.key} className={`dash-metrics__card dash-metrics__card--${card.accent}`}>
          <div className="dash-metrics__icon">{card.icon}</div>
          <div className="dash-metrics__body">
            <span className="dash-metrics__label">{card.label}</span>
            <span className="dash-metrics__value">{card.value}</span>
            <span className="dash-metrics__sub">{card.sub}</span>
          </div>
        </article>
      ))}
    </div>
  )
}

export default OverviewMetrics
