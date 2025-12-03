import { createPortal } from "react-dom";
import "./Modal.scss";
import { useState } from "react";

const Modal = ({ setModal, handleModalSubmit }: any) => {
  const [menuName, setMenuName] = useState("");

  const handleCloseModal = () => setModal({ isOpen: false, menuId: "" });

  const handleAddSection = () => {
    if (!menuName.trim()) return;
    handleModalSubmit(menuName);
    setMenuName("");
  };

  return createPortal(
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="close-btn" onClick={handleCloseModal}>
          X
        </button>
        <h5 className="modal-title">Add New Section</h5>
        <div className="modal-body">
          <label htmlFor="name" className="modal-label">
            Name:
          </label>
          <input
            id="name"
            type="text"
            className="modal-input"
            value={menuName}
            onChange={(e) => setMenuName(e.target.value)}
            placeholder="Enter Name"
          />
        </div>
        <div className="modal-footer">
          <button type="button" className="btn" onClick={handleAddSection}>
            Add
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root")!
  );
};

export default Modal;
