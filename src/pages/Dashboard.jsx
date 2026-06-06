import { useEffect, useState } from 'react'
import { auth, db } from '../firebase/config'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

import OverviewMetrics from '../components/dashboard/OverviewMetrics'
import ThreatTrendsChart from '../components/dashboard/ThreatTrendsChart'
import DeviceStatusChart from '../components/dashboard/DeviceStatusChart'
import RecentAlertsTable from '../components/dashboard/RecentAlertsTable'
import './Dashboard.css'

function Dashboard() {
  const [profile, setProfile] = useState(null)
  const [user, setUser] = useState(null)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
  
    return () => unsubscribe()
  }, [])
  const handleLogout = async () => {
    try {
      await signOut(auth)
      window.location.href = '/login'
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const docRef = doc(db, 'users', currentUser.uid)
        const docSnap = await getDoc(docRef)
  
        if (docSnap.exists()) {
          setProfile(docSnap.data())
        }
      }
    })
  
    return () => unsubscribe()
  }, [])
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
          <h1 className="dashboard__title">Welcome {user?.email || 'User'}</h1>
        </div>
        <div className="dashboard__header-meta">
          <span className="dashboard__status">
            <span className="dashboard__status-dot" aria-hidden="true" />
            Live monitoring
          </span>
          <span className="dashboard__updated">Updated {lastUpdated}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <section className="dashboard__section">
  <div
    style={{
      background: '#112240',
      padding: '20px',
      borderRadius: '12px',
      marginBottom: '20px',
    }}
  >
    <h2>Profile Information</h2>

    <p>
      <strong>Name:</strong> {profile?.fullName}
    </p>

    <p>
      <strong>Email:</strong> {profile?.email}
    </p>

    <p>
      <strong>Hospital:</strong> {profile?.organizationName}
    </p>

    <p>
      <strong>Role:</strong> {profile?.role}
    </p>
  </div>
</section>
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
