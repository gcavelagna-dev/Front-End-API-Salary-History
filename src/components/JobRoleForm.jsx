import { useState } from 'react'
import Modal from './Modal'
import JobRolePicker from './JobRolePicker'

export default function JobRoleForm({ employee, onSubmit, onCancel, busy }) {
  const [newJobRole, setNewJobRole] = useState('')
  const [roleError, setRoleError] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!newJobRole) {
      setRoleError(true)
      return
    }
    onSubmit({ newJobRole })
  }

  return (
    <Modal
      title="Change job role"
      description={
        employee ? `${employee.name} · current role: ${employee.jobRole}` : undefined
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
      <form id="job-role-form" onSubmit={handleSubmit}>
        <div className="field">
          <span className="field-label">New job role</span>
          <JobRolePicker
            value={newJobRole}
            currentRole={employee && employee.jobRole}
            onChange={(jobRole) => {
              setNewJobRole(jobRole)
              setRoleError(false)
            }}
            disabled={busy}
          />
          {roleError ? <span className="error-text" role="alert">Choose a job role.</span> : null}
          <span className="hint">Changing the role does not change the salary.</span>
        </div>
      </form>
    </Modal>
  )
}
