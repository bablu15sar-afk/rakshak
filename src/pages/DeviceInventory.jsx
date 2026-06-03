import { useMemo, useState } from 'react'
import {
  deviceCategories,
  hospitalDevices,
  categoryLabels,
} from '../data/deviceInventoryData'
import '../components/dashboard/DashboardCharts.css'
import './DeviceInventory.css'

const statusLabels = {
  online: 'Online',
  offline: 'Offline',
  maintenance: 'Maintenance',
  quarantined: 'Quarantined',
}

const riskLabels = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

function DeviceInventory() {
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filteredDevices = useMemo(() => {
    const query = search.trim().toLowerCase()
    return hospitalDevices.filter((device) => {
      const matchesCategory = category === 'all' || device.category === category
      const matchesSearch =
        !query ||
        device.name.toLowerCase().includes(query) ||
        device.ipAddress.includes(query) ||
        device.id.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [category, search])

  const counts = useMemo(() => {
    const byCategory = {}
    hospitalDevices.forEach((d) => {
      byCategory[d.category] = (byCategory[d.category] || 0) + 1
    })
    return byCategory
  }, [])

  return (
    <div className="device-inv">
      <header className="device-inv__header">
        <div>
          <p className="device-inv__breadcrumb">Security operations / Device inventory</p>
          <h1 className="device-inv__title">Device inventory</h1>
          <p className="device-inv__desc">
            Hospital-connected assets across imaging, clinical, and IT segments.
          </p>
        </div>
        <div className="device-inv__summary">
          <span className="device-inv__summary-value">{hospitalDevices.length}</span>
          <span className="device-inv__summary-label">Total devices</span>
        </div>
      </header>

      <div className="device-inv__toolbar">
        <div className="device-inv__filters" role="tablist" aria-label="Device categories">
          {deviceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`device-inv__filter${category === cat.id ? ' device-inv__filter--active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
              {cat.id !== 'all' && counts[cat.id] != null && (
                <span className="device-inv__filter-count">{counts[cat.id]}</span>
              )}
            </button>
          ))}
        </div>
        <div className="device-inv__search-wrap">
          <svg className="device-inv__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            className="device-inv__search"
            placeholder="Search name, IP, or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search devices"
          />
        </div>
      </div>

      <div className="dash-panel device-inv__panel">
        <header className="dash-panel__header">
          <h2 className="dash-panel__title">
            {category === 'all' ? 'All hospital devices' : deviceCategories.find((c) => c.id === category)?.label}
          </h2>
          <span className="dash-panel__meta">{filteredDevices.length} shown</span>
        </header>

        <div className="device-inv__table-wrap">
          <table className="device-inv__table">
            <thead>
              <tr>
                <th>Device name</th>
                <th>Type</th>
                <th>IP address</th>
                <th>Status</th>
                <th>Risk level</th>
                <th>Last seen</th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="device-inv__empty">
                    No devices match your filters.
                  </td>
                </tr>
              ) : (
                filteredDevices.map((device) => (
                  <tr key={device.id}>
                    <td>
                      <div className="device-inv__name-cell">
                        <span className="device-inv__name">{device.name}</span>
                        <span className="device-inv__id">{device.id}</span>
                      </div>
                    </td>
                    <td className="device-inv__type">{categoryLabels[device.category]}</td>
                    <td className="device-inv__ip">{device.ipAddress}</td>
                    <td>
                      <span className={`device-inv__status device-inv__status--${device.status}`}>
                        {statusLabels[device.status]}
                      </span>
                    </td>
                    <td>
                      <span className={`device-inv__risk device-inv__risk--${device.riskLevel}`}>
                        {riskLabels[device.riskLevel]}
                      </span>
                    </td>
                    <td className="device-inv__seen">{device.lastSeen}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DeviceInventory
