import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import DashboardLayout from './layouts/DashboardLayout'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import DeviceInventory from './pages/DeviceInventory'
import IncidentReports from './pages/IncidentReports'
import Threats from './pages/Threats'
import Compliance from './pages/Compliance'
import Reports from './pages/Reports'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="devices" element={<DeviceInventory />} />
          <Route path="incidents" element={<IncidentReports />} />
          <Route path="threats" element={<Threats />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="reports" element={<Reports />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App