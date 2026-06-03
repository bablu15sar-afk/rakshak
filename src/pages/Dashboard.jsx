import OverviewMetrics from '../components/dashboard/OverviewMetrics'
import ThreatTrendsChart from '../components/dashboard/ThreatTrendsChart'
import DeviceStatusChart from '../components/dashboard/DeviceStatusChart'
import RecentAlertsTable from '../components/dashboard/RecentAlertsTable'
import './Dashboard.css'

function Dashboard() {
  const lastUpdated = new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div>
          <p className="dashboard__breadcrumb">Security operations / Overview</p>
          <h1 className="dashboard__title">Dashboard overview</h1>
        </div>
        <div className="dashboard__header-meta">
          <span className="dashboard__status">
            <span className="dashboard__status-dot" aria-hidden="true" />
            Live monitoring
          </span>
          <span className="dashboard__updated">Updated {lastUpdated}</span>
        </div>
      </header>

      <section className="dashboard__section" aria-label="Key metrics">
        <OverviewMetrics />
      </section>

      <section className="dashboard__charts" aria-label="Analytics">
        <ThreatTrendsChart />
        <DeviceStatusChart />
      </section>

      <section className="dashboard__section" aria-label="Recent alerts">
        <RecentAlertsTable />
      </section>
    </div>
  )
}

export default Dashboard
