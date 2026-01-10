import React from "react";
import "./sidebar.css";
import SidebarHeader from "./Shared/SidebarHeader";
import SidebarFooter from "./Shared/SidebarFooter";
import SidebarBody from "./Shared/SidebarBody";

const Sidebar = (props) => {
  const { theme, setTheme } = props;
  return (
    <div className="sidebar">
      <SidebarHeader />
      <div className="sidebar-divider" />
      <SidebarBody />
      <div className="sidebar-divider" />
      <SidebarFooter theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default Sidebar;
