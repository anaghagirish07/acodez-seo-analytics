import React from "react";
import "./date-field.css";

const DateField = ({
  label,
  value,
  onChange,
  required = false,
  name,
}) => {
  return (
    <div className="datefield">
      {label && (
        <label className="datefield-label">
          {label} {required && <span className="required">*</span>}
        </label>
      )}

      <div className="datefield-wrapper">
        <input
          type="date"
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="datefield-input"
        />
      </div>
    </div>
  );
};

export default DateField;
