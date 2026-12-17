import { useState } from 'react'
import Modal from './Modal'
import JobRolePicker from './JobRolePicker'

const emptyForm = { name: '', email: '', wage: '', jobRole: '' }

export default function EmployeeForm({ employee, onSubmit, onCancel, busy }) {
  const isEdit = Boolean(employee)
  const [roleError, setRoleError] = useState(false)
  const [values, setValues] = useState(() =>
    employee
      ? {
        name: employee.name || '',
        email: employee.email || '',
        wage: employee.wage != null ? String(employee.wage) : '',
        jobRole: employee.jobRole || '',
      }
      : emptyForm,
  )
  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!values.jobRole) {
      setRoleError(true)
      return
    }
    onSubmit({
      name: values.name,
      email: values.email,
      wage: Number(values.wage),
      jobRole: values.jobRole,
    })
  }

  return (
    <Modal
      title={isEdit ? 'Edit employee' : 'Add employee'}
      description={isEdit ? 'Update the employee details.' : 'Fill in the details to add a new employee.'}
      onClose={busy ? () => { } : onCancel}
      size="lg"
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button type="submit" form="employee-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Saving…' : isEdit ? 'Save changes' : 'Add employee'}
          </button>
        </>
      }
    >
      <form id="employee-form" className="form-grid" onSubmit={handleSubmit}>
        <div className="field full">
          <label htmlFor="emp-name">Full name</label>
          <input
            id="emp-name"
            className="input"
            value={values.name}
            onChange={update('name')}
            maxLength={120}
            required
            autoFocus
          />
        </div>

        <div className="field full">
          <label htmlFor="emp-email">Email</label>
          <input
            id="emp-email"
            type="text"
            inputMode="email"
            autoComplete="email"
            className="input"
            value={values.email}
            onChange={update('email')}
            maxLength={150}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="emp-wage">Current salary (R$)</label>
          <input
            id="emp-wage"
            type="number"
            className="input"
            value={values.wage}
            onChange={update('wage')}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div className="field full">
          <span className="field-label">Job role</span>
          <JobRolePicker
            value={values.jobRole}
            onChange={(jobRole) => {
              setValues((current) => ({ ...current, jobRole }))
              setRoleError(false)
            }}
          />
          {roleError ? <span className="error-text" role="alert">Choose a job role.</span> : null}
        </div>
      </form>
    </Modal>
  )
}
