import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
} from "recharts";
import { api } from "../api/api";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard").then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div className="admin-dashboard-page">Loading...</div>;

  const overviewData = [
    { name: "Hackathons", value: stats.totalHackathons },
    { name: "Challenges", value: stats.totalChallenges },
    { name: "Teams", value: stats.totalTeams },
    { name: "Participants", value: stats.totalParticipants },
    { name: "Judges", value: stats.totalJudges },
    { name: "Submissions", value: stats.totalSubmissions },
    { name: "Scores", value: stats.totalScores },
  ];

  const pieData = [
    { name: "Participants", value: stats.totalParticipants },
    { name: "Judges", value: stats.totalJudges },
    { name: "Teams", value: stats.totalTeams },
  ];

  const activityData = [
    { name: "Hackathons", value: stats.totalHackathons },
    { name: "Teams", value: stats.totalTeams },
    { name: "Submissions", value: stats.totalSubmissions },
    { name: "Scores", value: stats.totalScores },
  ];

  const colors = ["#22d3ee", "#34d399", "#60a5fa"];

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dashboard-bg">
        <div className="admin-grid" />
      </div>

      <div className="admin-header">
        <span>Command Center</span>
        <h1>Admin Dashboard</h1>
        <p>Live graphical overview of HackSphere activity.</p>
      </div>

      <div className="admin-stats-grid">
        {overviewData.map((item) => (
          <div className="admin-stat-card" key={item.name}>
            <span>{item.name}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>

      <div className="admin-chart-grid">
        <div className="admin-chart-card large">
          <h2>System Overview</h2>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={overviewData}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="value" fill="#22d3ee" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="admin-chart-card">
          <h2>Users & Teams</h2>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={115} label>
                {pieData.map((_, index) => (
                  <Cell key={index} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="admin-chart-card large">
          <h2>Competition Activity</h2>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={activityData}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#34d399"
                fill="#34d39955"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="admin-chart-card pending-card">
          <h2>Pending Requests</h2>
          <strong>{stats.pendingRequests}</strong>
          <p>Team member requests waiting for approval.</p>
        </div>
      </div>

      <div className="admin-actions">
        <Link to="/admin/hackathons">Hackathons</Link>
        <Link to="/admin/challenges">Challenges</Link>
        <Link to="/admin/teams">Teams</Link>
        <Link to="/admin/submissions">Submissions</Link>
        <Link to="/admin/scores">Scores</Link>
        <Link to="/admin/judges">Judges</Link>
      </div>
    </div>
  );
}