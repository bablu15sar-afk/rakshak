import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { deviceStatus } from '../../data/dashboardMockData'
import './DashboardCharts.css'

function DeviceStatusChart() {
  const total = deviceStatus.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="dash-panel">
      <header className="dash-panel__header">
        <h2 className="dash-panel__title">Device status</h2>
        <span className="dash-panel__meta">{total.toLocaleString()} endpoints</span>
      </header>
      <div className="dash-panel__chart dash-panel__chart--pie">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={deviceStatus}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {deviceStatus.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <ul className="dash-legend">
          {deviceStatus.map((item) => (
            <li key={item.name} className="dash-legend__item">
              <span className="dash-legend__dot" style={{ background: item.color }} />
              <span className="dash-legend__name">{item.name}</span>
              <span className="dash-legend__value">{item.value.toLocaleString()}</span>
              <span className="dash-legend__pct">
                {((item.value / total) * 100).toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value, payload: item } = payload[0]

  return (
    <div className="dash-tooltip">
      <p className="dash-tooltip__row">
        <span className="dash-tooltip__dot" style={{ background: item.color }} />
        {name}: <strong>{value.toLocaleString()}</strong>
      </p>
    </div>
  )
}

export default DeviceStatusChart
