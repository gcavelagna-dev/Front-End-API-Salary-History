import { Users, BriefcaseBusiness } from 'lucide-react'

export const NAV_ITEMS = [
  { key: 'employees', label: 'Employees', icon: Users },
  { key: 'roles', label: 'Job Roles', icon: BriefcaseBusiness },
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="17" width="4.5" height="9" rx="1" fill="#ffffff" />
        <rect x="13.75" y="12" width="4.5" height="14" rx="1" fill="#ffffff" />
        <rect x="21.5" y="7" width="4.5" height="19" rx="1" fill="#86efac" />
      </svg>
    </span>
  )
}

export default function Sidebar({ current, onNavigate, open, onClose }) {
  return (
    <>
      {open ? <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" /> : null}
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <div className="brand">
          <BrandMark />
          <div>
            <div className="brand-name">Salary Management</div>
            <div className="brand-sub">Dashboard</div>
          </div>
        </div>

        <nav className="nav" aria-label="Modules">
          <div className="nav-section-label">Administration</div>
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
            <a
              key={key}
              href={`#${key}`}
              className="nav-link"
              aria-current={current === key ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(key)
                onClose()
              }}
            >
              <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <strong>Salary Management Dashboard</strong>
          <span>Presentation layer · Java/Spring REST API</span>
        </div>
      </aside>
    </>
  )
}
