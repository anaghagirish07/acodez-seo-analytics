import React from "react";
import { FaSun , FaMoon } from "react-icons/fa";

const SidebarFooter = (props) => {
  const { theme, setTheme } = props;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="sidebar-footer">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "dark" ? (
          <>
            <FaSun /> Light Mode
          </>
        ) : (
          <>
            <FaMoon /> Dark Mode
          </>
        )}
      </button>
      <div className="help-box">
        <h4>Need Help?</h4>
        <p>Check our documentation</p>
      </div>
    </div>
  );
};

export default SidebarFooter;
