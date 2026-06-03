import './Features.css'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Real-time threat detection',
    description:
      'AI-powered monitoring across clinical networks identifies ransomware, lateral movement, and anomalous PHI access instantly.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 10h2M11 10h2M15 10h2" />
      </svg>
    ),
    title: 'IoMT device security',
    description:
      'Discover and segment infusion pumps, imaging systems, and connected medical devices without disrupting patient care.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6M9 15l2 2 4-4" />
      </svg>
    ),
    title: 'HIPAA compliance automation',
    description:
      'Continuous audit trails, access reviews, and policy templates aligned with HIPAA Security Rule requirements.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: '24/7 incident response',
    description:
      'Dedicated healthcare IR playbooks with containment workflows designed for emergency departments and critical care.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Role-based access control',
    description:
      'Granular permissions for clinicians, IT staff, and third-party vendors with zero-trust principles built in.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
    title: 'Unified security dashboard',
    description:
      'Single pane of glass for CISOs and hospital IT—vulnerability scores, compliance status, and executive reporting.',
  },
]

function Features() {
  return (
    <section id="features" className="features">
      <div className="features__inner">
        <header className="features__header">
          <span className="features__eyebrow">Capabilities</span>
          <h2 className="features__title">
            Built for the complexity of modern healthcare IT
          </h2>
          <p className="features__desc">
            From community hospitals to integrated delivery networks, Rakshak
            delivers defense-in-depth without slowing clinical workflows.
          </p>
        </header>

        <div className="features__grid">
          {features.map((feature) => (
            <article key={feature.title} className="features__card">
              <div className="features__icon">{feature.icon}</div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-desc">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
