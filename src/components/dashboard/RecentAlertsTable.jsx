import { recentAlerts } from '../../data/dashboardMockData'
import './RecentAlertsTable.css'

const severityLabels = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

function RecentAlertsTable() {
  return (
    <div className="dash-panel dash-alerts">
      <header className="dash-panel__header">
        <h2 className="dash-panel__title">Recent alerts</h2>
        <button type="button" className="dash-alerts__action">
          View all incidents
        </button>
      </header>

      <div className="dash-alerts__table-wrap">
        <table className="dash-alerts__table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Severity</th>
              <th>Alert</th>
              <th>Source</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentAlerts.map((alert) => (
              <tr key={alert.id}>
                <td className="dash-alerts__id">{alert.id}</td>
                <td>
                  <span className={`dash-alerts__severity dash-alerts__severity--${alert.severity}`}>
                    {severityLabels[alert.severity]}
                  </span>
                </td>
                <td className="dash-alerts__title">{alert.title}</td>
                <td className="dash-alerts__source">{alert.source}</td>
                <td className="dash-alerts__time">{alert.time}</td>
                <td>
                  <span className={`dash-alerts__status dash-alerts__status--${alert.status}`}>
                    {alert.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RecentAlertsTable
