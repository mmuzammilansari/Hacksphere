import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaUpload,
  FaBell,
  FaTrophy,
  FaRocket,
  FaUserPlus,
  FaFolderOpen,
  FaArrowRight,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantDashboard.css";

export default function ParticipantDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [stats, setStats] = useState({
    myTeams: 0,
    mySubmissions: 0,
    pendingRequests: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const [teamsRes, submissionsRes, requestsRes] = await Promise.all([
      api.get("/teams"),
      api.get("/submissions"),
      api.get(`/member-requests/${user.user_id}`),
    ]);

    const myTeams = teamsRes.data.filter(
      (team) => team.leader_user_id === user.user_id
    );

    const myTeamIds = myTeams.map((team) => team.team_id);

    const mySubmissions = submissionsRes.data.filter((submission) =>
      myTeamIds.includes(submission.team_id)
    );

    const pendingRequests = requestsRes.data.filter(
      (request) => request.status === "Pending"
    );

    setStats({
      myTeams: myTeams.length,
      mySubmissions: mySubmissions.length,
      pendingRequests: pendingRequests.length,
    });
  };

  const statCards = [
    {
      label: "My Teams",
      value: stats.myTeams,
      icon: <FaUsers />,
    },
    {
      label: "My Submissions",
      value: stats.mySubmissions,
      icon: <FaUpload />,
    },
    {
      label: "Pending Requests",
      value: stats.pendingRequests,
      icon: <FaBell />,
    },
  ];

  const actions = [
    {
      title: "View Hackathons",
      desc: "Explore active competitions and join using registration codes.",
      path: "/participant/hackathons",
      icon: <FaRocket />,
    },
    {
      title: "Create Team",
      desc: "Start your team and invite members to collaborate.",
      path: "/participant/team",
      icon: <FaUserPlus />,
    },
    {
      title: "Manage Members",
      desc: "Send requests and manage team member workflow.",
      path: "/participant/team-members",
      icon: <FaUsers />,
    },
    {
      title: "Team Requests",
      desc: "Accept or reject invitations from other teams.",
      path: "/participant/requests",
      icon: <FaBell />,
    },
    {
      title: "My Teams",
      desc: "View all teams where you are leading the competition.",
      path: "/participant/my-teams",
      icon: <FaFolderOpen />,
    },
    {
      title: "Submit Project",
      desc: "Upload project details, GitHub repository and demo link.",
      path: "/participant/submission",
      icon: <FaUpload />,
    },
    {
      title: "My Submissions",
      desc: "Track your submitted projects and competition entries.",
      path: "/participant/my-submissions",
      icon: <FaFolderOpen />,
    },
    {
      title: "Leaderboard",
      desc: "View live rankings and winner teams based on judges’ scores.",
      path: "/leaderboard",
      icon: <FaTrophy />,
    },
  ];

  return (
    <div className="participant-page">
      <div className="participant-bg">
        <div className="participant-grid" />
        <div className="participant-glow glow-one" />
        <div className="participant-glow glow-two" />
      </div>

      <motion.div
        className="participant-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Participant Arena</span>
        <h1>Welcome, {user?.full_name || "Participant"}</h1>
        <p>
          Build your team, submit your project, manage requests and track your
          competition journey.
        </p>
      </motion.div>

      <div className="participant-stat-grid">
        {statCards.map((item, index) => (
          <motion.div
            className="participant-stat-card"
            key={item.label}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8, scale: 1.03 }}
          >
            <div className="participant-stat-icon">{item.icon}</div>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="participant-section-title"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <span>Quick Actions</span>
        <h2>Your competition control panel</h2>
      </motion.div>

      <div className="participant-action-grid">
        {actions.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.06 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Link className="participant-action-card" to={item.path}>
              <div className="participant-action-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span>
                Open <FaArrowRight />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}