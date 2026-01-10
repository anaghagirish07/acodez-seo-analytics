import React from "react";
import "./textfield.css";

const TextField = ({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
  name,
}) => {
  return (
    <div className="textfield">
      {label && (
        <label className="textfield-label">
          {label} {required && <span className="required">*</span>}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="textfield-input"
      />
    </div>
  );
};

export default TextField;
