import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaTrophy,
  FaUsers,
  FaUpload,
  FaChartLine,
  FaUserShield,
  FaGavel,
} from "react-icons/fa";
import "./Sidebar.css";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: <FaHome /> },
  { label: "Hackathons", path: "/hackathons", icon: <FaTrophy /> },
  { label: "Teams", path: "/teams", icon: <FaUsers /> },
  { label: "Submissions", path: "/submissions", icon: <FaUpload /> },
  { label: "Leaderboard", path: "/leaderboard", icon: <FaChartLine /> },
  { label: "Admin", path: "/admin", icon: <FaUserShield /> },
  { label: "Judge", path: "/judge", icon: <FaGavel /> },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>H</span>
        <div>
          <h2>HackSphere</h2>
          <p>Command Center</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>DBMS Project</p>
        <strong>SQL Server</strong>
      </div>
    </aside>
  );
}