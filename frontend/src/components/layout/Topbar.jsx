import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";
import "./Topbar.css";

export default function Topbar({ title = "Dashboard", subtitle = "HackSphere Command Center" }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <FaSearch />
          <input type="text" placeholder="Search modules..." />
        </div>

        <button className="icon-btn">
          <FaBell />
        </button>

        <div className="user-pill">
          <FaUserCircle />
          <div>
            <strong>{user?.name || "HackSphere User"}</strong>
            <span>{user?.role || "Guest"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}