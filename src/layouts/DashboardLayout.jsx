import { Outlet } from 'react-router-dom'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import './DashboardLayout.css'

function DashboardLayout() {
  return (
    <div className="dash-layout">
      <DashboardSidebar />
      <div className="dash-layout__main">
        <Outlet />
      </div>
    </div>
  )
}

export default DashboardLayout
