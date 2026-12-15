import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard").then((res) => setStats(res.data));
  }, []);

  if (!stats) return <h2>Loading...</h2>;

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
<p className="page-subtitle">HackSphere command center overview</p>

<div className="dashboard-grid">
  <div className="stat-card">
    <span>Total Hackathons</span>
    <h3>{stats.totalHackathons}</h3>
  </div>

  <div className="stat-card">
    <span>Total Challenges</span>
    <h3>{stats.totalChallenges}</h3>
  </div>

  <div className="stat-card">
    <span>Total Teams</span>
    <h3>{stats.totalTeams}</h3>
  </div>

  <div className="stat-card">
    <span>Total Submissions</span>
    <h3>{stats.totalSubmissions}</h3>
  </div>

  <div className="stat-card">
    <span>Total Judges</span>
    <h3>{stats.totalJudges}</h3>
  </div>

  <div className="stat-card">
    <span>Total Sponsors</span>
    <h3>{stats.totalSponsors || 0}</h3>
  </div>
</div>
    </div>
  );
}