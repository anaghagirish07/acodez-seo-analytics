import React from "react";
import menuData from "../MenuData";
import { NavLink } from "react-router-dom";

const SidebarBody = () => {
  return (
    <ul className="sidebar-menu">
      {menuData
        .filter((item) => item.showSidebar)
        .map((item) => (
          <li key={item.id}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
              }
            >
              <span className="menu-icon">{item.menuIcon}</span>
              <span className="menu-label">{item.label}</span>
            </NavLink>
          </li>
        ))}
    </ul>
  );
};

export default SidebarBody;
