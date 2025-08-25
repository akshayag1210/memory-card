function Modal({ onClose }) {
  return (
    <div className="modal-container">
      <p>You Lost</p>
      <button className="closeModal" onClick={onClose}>
        Close
      </button>
    </div>
  );
}

export default Modal;
