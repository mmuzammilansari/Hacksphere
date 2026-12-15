import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const close = () => setOpen(false);

  const adminLinks = [
    ["/admin", "Dashboard"],
    ["/admin/hackathons", "Hackathons"],
    ["/admin/challenges", "Challenges"],
    ["/admin/teams", "Teams"],
    ["/admin/submissions", "Submissions"],
    ["/admin/scores", "Scores"],
    ["/admin/judges", "Judges"],
    ["/leaderboard", "Leaderboard"],
  ];

  const participantLinks = [
    ["/participant", "Dashboard"],
    ["/participant/hackathons", "Hackathons"],
    ["/participant/team", "Create Team"],
    ["/participant/team-members", "Members"],
    ["/participant/requests", "Requests"],
    ["/participant/my-teams", "My Teams"],
    ["/participant/submission", "Submit"],
    ["/participant/my-submissions", "Submissions"],
    ["/leaderboard", "Leaderboard"],
  ];

  const judgeLinks = [
    ["/judge", "Dashboard"],
    ["/judge/submissions", "Review"],
    ["/judge/scores", "My Scores"],
    ["/leaderboard", "Leaderboard"],
  ];

  let links = [
    ["/login", "Login"],
    ["/register", "Register"],
    ["/leaderboard", "Leaderboard"],
  ];

  if (user?.role === "Admin") links = adminLinks;
  if (user?.role === "Participant") links = participantLinks;
  if (user?.role === "Judge") links = judgeLinks;

  return (
    <nav className="premium-navbar">
      <Link to="/" className="nav-logo" onClick={close}>
        <span>H</span>
        <strong>HackSphere</strong>
      </Link>

      <button className="nav-menu-btn" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`nav-links ${open ? "show" : ""}`}>
        {links.map(([path, label]) => (
          <NavLink
            key={path}
            to={path}
            onClick={close}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {label}
          </NavLink>
        ))}

        {user && (
          <div className="nav-user">
            <FaUserCircle />
            <div>
              <strong>{user.full_name}</strong>
              <span>{user.role}</span>
            </div>
          </div>
        )}

        {user && (
          <button className="logout-btn" onClick={logout}>
            <FaSignOutAlt /> Logout
          </button>
        )}
      </div>
    </nav>
  );
}

// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { FaRocket, FaBars, FaTimes } from "react-icons/fa";
// import { useState } from "react";
// import "./Navbar.css";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);
//   const user = JSON.parse(localStorage.getItem("user") || "null");

//   const logout = () => {
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   const guestLinks = [
//     { label: "Login", path: "/login" },
//     { label: "Register", path: "/register" },
//     { label: "Leaderboard", path: "/leaderboard" },
//   ];

//   const adminLinks = [
//     { label: "Dashboard", path: "/admin" },
//     { label: "Hackathons", path: "/admin/hackathons" },
//     { label: "Challenges", path: "/admin/challenges" },
//     { label: "Teams", path: "/admin/teams" },
//     { label: "Submissions", path: "/admin/submissions" },
//     { label: "Scores", path: "/admin/scores" },
//     { label: "Leaderboard", path: "/leaderboard" },
//     { label: "Judges", path: "/admin/judges" },
//   ];

//   const participantLinks = [
//     { label: "Dashboard", path: "/participant" },
//     { label: "Hackathons", path: "/participant/hackathons" },
//     { label: "Create Team", path: "/participant/team" },
//     { label: "Team Members", path: "/participant/team-members" },
//     { label: "My Teams", path: "/participant/my-teams" },
//     { label: "Submit Project", path: "/participant/submission" },
//     { label: "My Submissions", path: "/participant/my-submissions" },
//     { label: "Requests", path: "/participant/requests" },
//     { label: "Leaderboard", path: "/leaderboard" },
//   ];

//   const judgeLinks = [
//     { label: "Dashboard", path: "/judge" },
//     { label: "Review Submissions", path: "/judge/submissions" },
//     { label: "My Scores", path: "/judge/scores" },
//     { label: "Leaderboard", path: "/leaderboard" },
//   ];

//   const links =
//     user?.role === "Admin"
//       ? adminLinks
//       : user?.role === "Participant"
//       ? participantLinks
//       : user?.role === "Judge"
//       ? judgeLinks
//       : guestLinks;

//   return (
//     <nav className="premium-navbar">
//       <Link to="/" className="navbar-logo">
//         {/* Logo ready ho to img uncomment kar dena */}
//         {/* <img src="/logo.png" alt="HackSphere Logo" /> */}

//         <span className="logo-icon">
//           <FaRocket />
//         </span>

//         <div>
//           <h2>HackSphere</h2>
//           <p>Command Center</p>
//         </div>
//       </Link>

//       <button className="navbar-toggle" onClick={() => setOpen(!open)}>
//         {open ? <FaTimes /> : <FaBars />}
//       </button>

//       <div className={`navbar-links ${open ? "show" : ""}`}>
//         {links.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             onClick={() => setOpen(false)}
//             className={({ isActive }) =>
//               isActive ? "nav-link active" : "nav-link"
//             }
//           >
//             {item.label}
//           </NavLink>
//         ))}

//         {user && (
//           <button className="logout-btn" onClick={logout}>
//             Logout
//           </button>
//         )}
//       </div>
//     </nav>
//   );
// }