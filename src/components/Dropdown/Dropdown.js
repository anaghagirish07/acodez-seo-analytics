import React from "react";
import "./dropdown.css";

const Dropdown = ({ label, required, value, options, onChange }) => {
  return (
    <div className="dropdown-field">
      {label && (
        <label className="dropdown-label">
          {label} {required && <span className="required">*</span>}
        </label>
      )}

      <select
        className="dropdown"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
