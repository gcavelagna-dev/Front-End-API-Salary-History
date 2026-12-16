import { useState } from 'react'
import Modal from './Modal'
import { formatCurrency } from '../lib/format'

export default function WageRaiseForm({ employee, onSubmit, onCancel, busy }) {
  const [percentage, setPercentage] = useState('')
  const [reason, setReason] = useState('')
  const [appliedBy, setAppliedBy] = useState('')

  const percentNumber = Number(percentage)

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({ percentage: percentNumber, reason, appliedBy })
  }

  return (
    <Modal
      title="Apply salary raise"
      description={employee ? `${employee.name} · current salary ${formatCurrency(employee.wage)}` : undefined}
      onClose={busy ? () => { } : onCancel}
      size="lg"
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button type="submit" form="wage-raise-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Applying…' : 'Apply raise'}
          </button>
        </>
      }
    >
      <form id="wage-raise-form" className="form-grid" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="raise-percentage">Percentage (%)</label>
          <input
            id="raise-percentage"
            type="number"
            className="input"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value)}
            autoFocus
          />
        </div>

        <div className="field">
          <label htmlFor="raise-applied-by">Applied by</label>
          <input
            id="raise-applied-by"
            className="input"
            value={appliedBy}
            onChange={(e) => setAppliedBy(e.target.value)}
          />
        </div>

        <div className="field full">
          <label htmlFor="raise-reason">Reason</label>
          <textarea
            id="raise-reason"
            className="textarea"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>
      </form>
    </Modal>
  )
}
