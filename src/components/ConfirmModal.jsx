import './ConfirmModal.css'

function ConfirmModal({ title, message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2 className="modal-title">{title}</h2>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button className="modal-btn modal-btn-cancel" onClick={onCancel}>
            No, don't delete
          </button>
          <button className="modal-btn modal-btn-confirm" onClick={onConfirm}>
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
