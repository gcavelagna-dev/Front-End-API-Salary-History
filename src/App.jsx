import { useCallback, useEffect, useState } from 'react'
import { Menu, AlertTriangle, Plus } from 'lucide-react'
import Sidebar, { NAV_ITEMS } from './components/Sidebar'
import { ToastProvider } from './components/Toast'
import Employees from './pages/Employees'
import Roles from './pages/Roles'
import { usersApi } from './lib/api'

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => window.innerWidth < 900)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = (e) => setNarrow(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return narrow
}

function Shell() {
  const isNarrow = useIsNarrow()
  const initialHash = window.location.hash.replace('#', '')
  const [page, setPage] = useState(() => ['employees', 'roles'].includes(initialHash) ? initialHash : 'employees')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [status, setStatus] = useState('loading')
  const [groupedByRole, setGroupedByRole] = useState({})
  const [groupedError, setGroupedError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const loadGrouped = useCallback(async () => {
    setStatus('loading')
    try {
      const data = await usersApi.groupedByRole()
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('The API returned an invalid grouped-users response.')
      }
      setGroupedByRole(data)
      setGroupedError('')
      setStatus('ready')
    } catch (error) {
      setGroupedError(error?.message || 'Could not load role groups.')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    loadGrouped()
  }, [loadGrouped, refreshKey])

  const refresh = useCallback(() => setRefreshKey((key) => key + 1), [])

  const current = NAV_ITEMS.find((item) => item.key === page)

  const handleNavigate = (key) => {
    setPage(key)
    window.location.hash = key
  }

  return (
    <div className="app-shell">
      <Sidebar
        current={page}
        onNavigate={handleNavigate}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main">
        <header className="topbar">
          {isNarrow ? (
            <button
              type="button"
              className="topbar-toggle"
              aria-label="Open navigation"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen((v) => !v)}
            >
              <Menu size={18} />
            </button>
          ) : null}
          <div className="topbar-title">
            <span>Administration</span>
            <h1>{current?.label || 'Employees'}</h1>
          </div>
          <div className="topbar-actions">
            {page === 'employees' ? null : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => handleNavigate('employees')}
              >
                <Plus size={15} aria-hidden="true" />
                Add employee
              </button>
            )}
          </div>
        </header>

        <main className="content">
          {status === 'error' ? (
            <div className="alert-banner" role="alert">
              <AlertTriangle size={17} aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <strong>Could not load role groups.</strong> {groupedError}{' '}
                <button type="button" className="btn btn-ghost btn-sm" onClick={refresh} style={{ padding: '0 4px' }}>
                  Try again
                </button>
              </div>
            </div>
          ) : null}

          {page === 'employees' ? (
            <Employees status={status} onRefresh={refresh} />
          ) : null}

          {page === 'roles' ? (
            <Roles status={status} groupedByRole={groupedByRole} onRefresh={refresh} onNavigate={handleNavigate} />
          ) : null}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  )
}
