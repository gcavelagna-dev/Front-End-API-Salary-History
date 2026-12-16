import { useState } from 'react'
import Modal from './Modal'
import { formatRoleName } from '../lib/format'

export default function JobRoleForm({ employee, onSubmit, onCancel, busy }) {
  const [newJobRole, setNewJobRole] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({ newJobRole })
  }

  return (
    <Modal
      title="Change job role"
      description={
        employee ? `${employee.name} · current role: ${formatRoleName(employee.jobRole)}` : undefined
      }
      onClose={busy ? () => { } : onCancel}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button type="submit" form="job-role-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Changing…' : 'Change role'}
          </button>
        </>
      }
    >
      <form id="job-role-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="role-new">New job role</label>
          <input
            id="role-new"
            className="input"
            value={newJobRole}
            onChange={(e) => setNewJobRole(e.target.value)}
            placeholder="DEVOPS_ENGINEER"
            autoFocus
          />
          <span className="hint">Enter the role enum value; the API validates it.</span>
          <span className="hint">Changing the role does not change the salary.</span>
        </div>
      </form>
    </Modal>
  )
}
