import { useState } from 'react'
import { ChevronRight, BriefcaseBusiness, TrendingUp } from 'lucide-react'
import { TableState } from '../components/EnterpriseTable'
import WageRaiseForm from '../components/WageRaiseForm'
import JobRoleForm from '../components/JobRoleForm'
import { useToast } from '../components/Toast'
import { usersApi } from '../lib/api'
import { formatCurrency } from '../lib/format'
import { formatJobRole } from '../lib/jobRoles'

export default function Roles({ status, groupedByRole, onRefresh, onNavigate }) {
  const { push } = useToast()
  const [modal, setModal] = useState(null)
  const [busy, setBusy] = useState(false)
  const loading = status === 'loading'
  const groups = Object.entries(groupedByRole || {})

  const closeModal = () => !busy && setModal(null)

  const runAction = async (action, successMessage, errorMessage) => {
    setBusy(true)
    try {
      await action()
      push(successMessage, 'success')
      setModal(null)
      onRefresh()
    } catch (err) {
      push(err?.message || errorMessage, 'error')
    } finally {
      setBusy(false)
    }
  }

  const handleWageRaise = (payload) =>
    runAction(
      () => usersApi.applyWageRaise(modal.employee.id, payload),
      'Salary raise applied successfully.',
      'Could not apply the salary raise.',
    )

  const handleJobRole = (payload) =>
    runAction(
      () => usersApi.changeJobRole(modal.employee.id, payload),
      'Job role changed successfully.',
      'Could not change the job role.',
    )

  return (
    <>
      <div className="page-head">
        <div>
          <h2>Job Roles</h2>
          <p>Employees grouped by role, with actions to change a role or apply a raise.</p>
        </div>
      </div>

      {loading ? (
        <div className="panel panel-body stack">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 42 }} />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <div className="panel">
          <TableState
            icon={BriefcaseBusiness}
            title="No roles in use"
            description="Once employees are registered, they will be grouped here by role."
            action={
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('employees')}>
                Go to Employees
              </button>
            }
          />
        </div>
      ) : (
        <div className="role-group-list">
          {groups.map(([jobRole, users]) => (
            <details className="role-group" key={jobRole} open>
              <summary>
                <ChevronRight size={16} className="chev" aria-hidden="true" />
                <span style={{ fontWeight: 600 }}>{formatJobRole(jobRole)}</span>
              </summary>
              <ul>
                {users.map((user) => (
                  <li key={user.id}>
                    <div className="grow">
                      <div className="name">{user.name}</div>
                      <div className="email">{user.email}</div>
                    </div>
                    <span className="num">{formatCurrency(user.wage)}</span>
                    <button
                      type="button"
                      className="icon-btn"
                      title="Change job role"
                      aria-label={`Change job role for ${user.name}`}
                      onClick={() => setModal({ type: 'role', employee: user })}
                    >
                      <BriefcaseBusiness size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      title="Apply salary raise"
                      aria-label={`Apply salary raise for ${user.name}`}
                      onClick={() => setModal({ type: 'raise', employee: user })}
                    >
                      <TrendingUp size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}

      {modal?.type === 'raise' ? (
        <WageRaiseForm employee={modal.employee} onSubmit={handleWageRaise} onCancel={closeModal} busy={busy} />
      ) : null}
      {modal?.type === 'role' ? (
        <JobRoleForm employee={modal.employee} onSubmit={handleJobRole} onCancel={closeModal} busy={busy} />
      ) : null}
    </>
  )
}
