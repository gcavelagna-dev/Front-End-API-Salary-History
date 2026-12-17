import { useCallback, useEffect, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  TrendingUp,
  BriefcaseBusiness,
  Users as UsersIcon,
  SearchX,
} from 'lucide-react'
import { SearchInput, TableState, SkeletonRows } from '../components/EnterpriseTable'
import EmployeeForm from '../components/EmployeeForm'
import WageRaiseForm from '../components/WageRaiseForm'
import JobRoleForm from '../components/JobRoleForm'
import ConfirmDialog from '../components/ConfirmDialog'
import { useToast } from '../components/Toast'
import { usersApi } from '../lib/api'
import { formatCurrency, initials } from '../lib/format'
import { formatJobRole } from '../lib/jobRoles'

export default function Employees({ status, onRefresh }) {
  const { push } = useToast()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [pageData, setPageData] = useState({ content: [], totalElements: 0, totalPages: 0 })
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)
  const [busy, setBusy] = useState(false)

  const loadPage = useCallback(async () => {
    setLoading(true)
    try {
      const data = await usersApi.list({ page, search })
      if (
        !data ||
        !Array.isArray(data.content) ||
        typeof data.totalElements !== 'number' ||
        typeof data.totalPages !== 'number'
      ) {
        throw new Error('The API returned an invalid paginated users response.')
      }
      setPageData({
        content: data.content,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
      })
    } catch (err) {
      push(err?.message || 'Could not load employees.', 'error')
      setPageData({ content: [], totalElements: 0, totalPages: 0 })
    } finally {
      setLoading(false)
    }
  }, [page, search, push])

  useEffect(() => {
    loadPage()
  }, [loadPage])

  useEffect(() => {
    setPage(0)
  }, [search])

  const closeModal = () => {
    if (!busy) setModal(null)
  }

  const runAction = async (action, successMessage, errorMessage) => {
    setBusy(true)
    try {
      await action()
      push(successMessage, 'success')
      setModal(null)
      onRefresh()
      await loadPage()
    } catch (err) {
      push(err?.message || errorMessage, 'error')
    } finally {
      setBusy(false)
    }
  }

  const handleSave = (payload) => {
    const employee = modal.employee
    return runAction(
      () => (employee ? usersApi.update(employee.id, payload) : usersApi.create(payload)),
      employee ? 'Employee updated successfully.' : 'Employee created successfully.',
      'Could not save the employee.',
    )
  }

  const handleWageRaise = (payload) =>
    runAction(
      () => usersApi.applyWageRaise(modal.employee.id, payload),
      'Salary raise applied and recorded.',
      'Could not apply the salary raise.',
    )

  const handleJobRole = (payload) =>
    runAction(
      () => usersApi.changeJobRole(modal.employee.id, payload),
      'Job role updated successfully.',
      'Could not change the job role.',
    )

  const handleDelete = () =>
    runAction(
      () => usersApi.remove(modal.employee.id),
      'Employee removed successfully.',
      'Could not remove the employee.',
    )

  const { content, totalElements, totalPages } = pageData
  const hasResults = content.length > 0

  return (
    <>
      <div className="page-head">
        <div>
          <h2>Employees</h2>
          <p>Browse, add, edit and manage employee compensation and job roles.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setModal({ type: 'create' })}>
          <Plus size={16} aria-hidden="true" />
          Add employee
        </button>
      </div>

      <section className="panel" aria-label="Employee list">
        <div className="toolbar">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by name or email"
            label="Search employees"
          />
          <div className="spacer" />
          <span className="muted">
            {loading ? 'Loading…' : `${totalElements} employee${totalElements === 1 ? '' : 's'}`}
          </span>
        </div>

        <div className="table-wrap">
          <table className="table">
            <caption className="sr-only">Registered employees</caption>
            <thead>
              <tr>
                <th scope="col">Employee</th>
                <th scope="col">Job role</th>
                <th scope="col" className="num">Current salary</th>
                <th scope="col" style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading || status === 'loading' ? (
                <SkeletonRows columns={4} rows={5} />
              ) : !hasResults ? (
                <tr>
                  <td colSpan={4}>
                    {search !== '' ? (
                      <TableState
                        icon={SearchX}
                        title="No results found"
                        description="No employee matches the search term."
                      />
                    ) : (
                      <TableState
                        icon={UsersIcon}
                        title="No employees yet"
                        description="Add the first employee to start managing salaries and roles."
                      />
                    )}
                  </td>
                </tr>
              ) : (
                content.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="cell-user">
                        <span className="avatar" aria-hidden="true">{initials(user.name)}</span>
                        <div>
                          <div className="name">{user.name}</div>
                          <div className="email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-green">{formatJobRole(user.jobRole)}</span>
                    </td>
                    <td className="num">{formatCurrency(user.wage)}</td>
                    <td>
                      <div className="cell-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          title="Edit employee"
                          aria-label={`Edit ${user.name}`}
                          onClick={() => setModal({ type: 'edit', employee: user })}
                        >
                          <Pencil size={16} />
                        </button>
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
                        <button
                          type="button"
                          className="icon-btn danger"
                          title="Remove employee"
                          aria-label={`Remove ${user.name}`}
                          onClick={() => setModal({ type: 'delete', employee: user })}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && hasResults ? (
          <div className="pagination">
            <span>
              Page {page + 1} of {Math.max(totalPages, 1)}
            </span>
            <div className="pagination-controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
              >
                Previous
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </section>

      {modal?.type === 'create' || modal?.type === 'edit' ? (
        <EmployeeForm employee={modal.employee} onSubmit={handleSave} onCancel={closeModal} busy={busy} />
      ) : null}

      {modal?.type === 'raise' ? (
        <WageRaiseForm employee={modal.employee} onSubmit={handleWageRaise} onCancel={closeModal} busy={busy} />
      ) : null}

      {modal?.type === 'role' ? (
        <JobRoleForm employee={modal.employee} onSubmit={handleJobRole} onCancel={closeModal} busy={busy} />
      ) : null}

      {modal?.type === 'delete' ? (
        <ConfirmDialog
          title="Remove employee"
          description={`Are you sure you want to remove ${modal.employee.name}?`}
          confirmLabel="Remove"
          onConfirm={handleDelete}
          onCancel={closeModal}
          busy={busy}
        />
      ) : null}
    </>
  )
}
