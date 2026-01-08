import React from "react";
import { FaSun } from "react-icons/fa";

const SidebarFooter = () => {
  return (
    <div className="sidebar-footer">
      <button className="light-mode-btn">
        <FaSun />
        <span>Light Mode</span>
      </button>

      <div className="help-box">
        <h4>Need Help?</h4>
        <p>Check our documentation</p>
      </div>
    </div>
  );
};

export default SidebarFooter;
