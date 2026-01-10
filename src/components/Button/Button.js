import React from "react";
import "./button.css";

const Button = ({ label, icon: Icon, onClick, variant = "primary" }) => {
  return (
    <button
      className={`custom-btn custom-btn--${variant}`}
      onClick={onClick}
      type="button"
    >
      {Icon && <Icon className="custom-btn__icon" />}
      <span>{label}</span>
    </button>
  );
};

export default Button;
