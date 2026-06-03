export const overviewMetrics = {
  totalDevices: 12847,
  activeThreats: 3,
  securityScore: 94,
  complianceScore: 88,
}

export const threatTrends = [
  { date: 'Mon', blocked: 42, investigated: 8, critical: 2 },
  { date: 'Tue', blocked: 38, investigated: 12, critical: 1 },
  { date: 'Wed', blocked: 55, investigated: 6, critical: 3 },
  { date: 'Thu', blocked: 47, investigated: 9, critical: 2 },
  { date: 'Fri', blocked: 61, investigated: 11, critical: 4 },
  { date: 'Sat', blocked: 29, investigated: 4, critical: 1 },
  { date: 'Sun', blocked: 33, investigated: 5, critical: 2 },
]

export const deviceStatus = [
  { name: 'Online', value: 11204, color: '#3ddc97' },
  { name: 'Offline', value: 892, color: '#64748b' },
  { name: 'Quarantined', value: 124, color: '#ff6b4a' },
  { name: 'Maintenance', value: 627, color: '#00bcf2' },
]

export const recentAlerts = [
  {
    id: 'ALT-28491',
    severity: 'critical',
    title: 'Ransomware behavior detected on endpoint',
    source: 'WS-HOSP-4421',
    time: '2 min ago',
    status: 'active',
  },
  {
    id: 'ALT-28488',
    severity: 'high',
    title: 'Unauthorized PHI access attempt',
    source: 'EHR-Gateway-03',
    time: '14 min ago',
    status: 'investigating',
  },
  {
    id: 'ALT-28482',
    severity: 'medium',
    title: 'Medical device firmware out of compliance',
    source: 'IoMT-Segment-B',
    time: '38 min ago',
    status: 'open',
  },
  {
    id: 'ALT-28479',
    severity: 'high',
    title: 'Lateral movement across clinical VLAN',
    source: 'NetFlow-Analyzer',
    time: '1 hr ago',
    status: 'contained',
  },
  {
    id: 'ALT-28471',
    severity: 'low',
    title: 'Failed login threshold exceeded',
    source: 'AD-Federation',
    time: '2 hr ago',
    status: 'resolved',
  },
  {
    id: 'ALT-28465',
    severity: 'medium',
    title: 'Unsigned driver loaded on imaging workstation',
    source: 'WS-RAD-118',
    time: '3 hr ago',
    status: 'resolved',
  },
]
