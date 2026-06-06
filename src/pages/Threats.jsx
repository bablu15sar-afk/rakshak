function Threats() {
  const threats = [
    {
      id: 1,
      name: 'Ransomware Attempt',
      severity: 'Critical',
      status: 'Blocked',
    },
    {
      id: 2,
      name: 'Unauthorized Login',
      severity: 'High',
      status: 'Investigating',
    },
    {
      id: 3,
      name: 'Malware Signature',
      severity: 'Medium',
      status: 'Resolved',
    },
  ]

  return (
    <div style={{ padding: '30px' }}>
      <h1>Threat Monitoring</h1>

      {threats.map((threat) => (
        <div
          key={threat.id}
          style={{
            padding: '15px',
            marginBottom: '10px',
            border: '1px solid #ddd',
            borderRadius: '10px',
          }}
        >
          <h3>{threat.name}</h3>
          <p>Severity: {threat.severity}</p>
          <p>Status: {threat.status}</p>
        </div>
      ))}
    </div>
  )
}

export default Threats