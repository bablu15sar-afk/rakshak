import { useState } from 'react'

function AddDevice() {
  const [deviceName, setDeviceName] = useState('')
  const [ipAddress, setIpAddress] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(deviceName)
    console.log(ipAddress)
  }

  return (
    <div style={{ padding: '30px' }}>
      <h1>Add Device</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Device Name"
          value={deviceName}
          onChange={(e) => setDeviceName(e.target.value)}
        />

        <br />
        <br />

        <input
          placeholder="IP Address"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Add Device</button>
      </form>
    </div>
  )
}

export default AddDevice