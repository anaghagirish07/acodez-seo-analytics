import React from "react";
import "./popup.css";

const Popup = ({ open, onClose, width = "md", title, body, footer }) => {
  if (!open) return null;

  return (
    <div className="popup-overlay">
      <div className={`popup-container popup-${width}`}>
        <div className="popup-header">
          <h3 className="popup-title">{title}</h3>
          <button className="popup-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="popup-body">{body}</div>

        {footer && <div className="popup-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default Popup;
