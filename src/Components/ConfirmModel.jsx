function ConfirmModal({ show, onClose, onConfirm ,title}) {
  if (!show) return null;

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content rounded-4">

          <div className="modal-header">
            <h5 className="modal-title fw-bold">
              Confirm Deletion
            </h5>

            <button
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body text-center py-4">
            <i className="fas fa-trash-alt fa-3x text-danger mb-3"></i>

            <h5>Are you sure?</h5>

            <p className="text-muted mb-0">
              Do you really want to remove all {title}?
              This action cannot be undone.
            </p>
          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="btn btn-danger"
              onClick={onConfirm}
            >
              Yes, Delete All
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
