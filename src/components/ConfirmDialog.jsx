import { AlertTriangle } from 'lucide-react'
import Modal from './Modal'

export default function ConfirmDialog({ title, description, confirmLabel = 'Confirm', onConfirm, onCancel, busy }) {
  return (
    <Modal
      title={title}
      description={description}
      onClose={busy ? () => { } : onCancel}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? 'Processing…' : confirmLabel}
          </button>
        </>
      }
    >
      <div className="row muted">
        <AlertTriangle size={18} aria-hidden="true" />
        <span>This action cannot be undone.</span>
      </div>
    </Modal>
  )
}
