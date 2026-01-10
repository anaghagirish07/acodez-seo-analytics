import {
  FaChartBar,
  FaChartLine,
  FaLink,
  FaUserCircle,
} from "react-icons/fa";

const KPIData = [
  {
    id: 1,
    title: "Organic Traffic",
    value: "24,582",
    change: "12.5% vs last month",
    trend: "up",
    icon: <FaChartBar />,
  },
  {
    id: 2,
    title: "Keywords Ranking",
    value: "1,247",
    change: "8.2% increase",
    trend: "up",
    icon: <FaChartLine />,
  },
  {
    id: 3,
    title: "Total Backlinks",
    value: "8,453",
    change: "156 this week",
    trend: "up",
    icon: <FaLink />,
  },
  {
    id: 4,
    title: "Domain Authority",
    value: "68/100",
    change: "2 points",
    trend: "down",
    icon: <FaUserCircle />,
  },
];

export default KPIData;
