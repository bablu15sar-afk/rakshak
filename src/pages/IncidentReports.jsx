function IncidentReports() {
  const incidents = [
    {
      id: 1,
      title: 'Malware detected on CT Scanner',
      severity: 'Critical',
      time: '10 minutes ago',
    },
    {
      id: 2,
      title: 'Unauthorized login attempt',
      severity: 'High',
      time: '30 minutes ago',
    },
    {
      id: 3,
      title: 'Workstation quarantined',
      severity: 'Critical',
      time: '1 hour ago',
    },
    {
      id: 4,
      title: 'Ventilator firmware outdated',
      severity: 'Medium',
      time: '3 hours ago',
    },
  ]

  return (
    <div style={{ padding: '30px' }}>
      <h1>Incident Reports</h1>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: '20px',
        }}
      >
        <thead>
          <tr>
            <th>Incident</th>
            <th>Severity</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td>{incident.title}</td>
              <td>{incident.severity}</td>
              <td>{incident.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default IncidentReports