import React from "react";
import "./Sidebar.css";
import SidebarHeader from "./Shared/SidebarHeader";
import SidebarFooter from "./Shared/SidebarFooter";
import SidebarBody from "./Shared/SidebarBody";

const Sidebar = () => {
  return (
    <div className="sidebar-container">
      <SidebarHeader />
      <SidebarBody />
      <SidebarFooter />
    </div>
  );
};

export default Sidebar;
