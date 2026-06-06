function Reports() {
  const reports = [
    'Monthly Security Report',
    'Device Risk Assessment',
    'Threat Analysis Report',
    'Compliance Audit Report',
  ]

  return (
    <div style={{ padding: '30px' }}>
      <h1>Reports Center</h1>

      <ul>
        {reports.map((report, index) => (
          <li key={index}>{report}</li>
        ))}
      </ul>
    </div>
  )
}

export default Reports