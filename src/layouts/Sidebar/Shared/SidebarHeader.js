import React from "react";
import { FaSearch } from "react-icons/fa";

const SidebarHeader = () => {
  return (
    <div className="sidebar-header">
      <div className="logo-icon">
        <FaSearch />
      </div>
      <h2>SEO Analytics</h2>
    </div>
  );
};

export default SidebarHeader;
