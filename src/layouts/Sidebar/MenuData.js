import { FaThLarge, FaLink, FaFileAlt, FaCheckSquare } from "react-icons/fa";

const menuData = [
  {
    id: 1,
    label: "Dashboard",
    showSidebar: true,
    menuIcon: <FaThLarge />,
    path: "/",
  },
  {
    id: 2,
    label: "Backlink Manager",
    showSidebar: true,
    menuIcon: <FaLink />,
    path: "/backlinkManager",
  },
  {
    id: 3,
    label: "Content Tasks",
    showSidebar: true,
    menuIcon: <FaFileAlt />,
    path: "/contentTasks",
  },
  {
    id: 4,
    label: "Normal Tasks",
    showSidebar: true,
    menuIcon: <FaCheckSquare />,
    path: "/normalTasks",
  },
];

export default menuData;
