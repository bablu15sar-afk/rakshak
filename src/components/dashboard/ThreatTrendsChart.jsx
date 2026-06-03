import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { threatTrends } from '../../data/dashboardMockData'
import './DashboardCharts.css'

function ThreatTrendsChart() {
  return (
    <div className="dash-panel">
      <header className="dash-panel__header">
        <h2 className="dash-panel__title">Threat trends</h2>
        <span className="dash-panel__meta">Last 7 days</span>
      </header>
      <div className="dash-panel__chart">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={threatTrends} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="blockedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0078d4" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#0078d4" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="investigatedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00bcf2" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#00bcf2" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
              formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="blocked"
              name="Blocked"
              stroke="#0078d4"
              strokeWidth={2}
              fill="url(#blockedGrad)"
            />
            <Area
              type="monotone"
              dataKey="investigated"
              name="Investigated"
              stroke="#00bcf2"
              strokeWidth={2}
              fill="url(#investigatedGrad)"
            />
            <Area
              type="monotone"
              dataKey="critical"
              name="Critical"
              stroke="#ff6b4a"
              strokeWidth={2}
              fill="rgba(255, 107, 74, 0.15)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="dash-tooltip">
      <p className="dash-tooltip__label">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="dash-tooltip__row">
          <span className="dash-tooltip__dot" style={{ background: entry.color }} />
          {entry.name}: <strong>{entry.value}</strong>
        </p>
      ))}
    </div>
  )
}

export default ThreatTrendsChart
