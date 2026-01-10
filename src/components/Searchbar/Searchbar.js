import React from "react";
import { FiSearch } from "react-icons/fi";
import "./searchbar.css";

const SearchBar = ({ value, onChange, placeholder }) => {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;


