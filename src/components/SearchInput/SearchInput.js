import React from "react";
import "./search-input.css";

const SearchInput = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div className="search-input-wrapper">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input-field"
      />
    </div>
  );
};

export default SearchInput;
