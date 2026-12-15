import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaEdit,
  FaTrash,
  FaPlus,
  FaTimes,
  FaRocket,
  FaCode,
  FaUserTie,
} from "react-icons/fa";
import { api } from "../api/api";
import "./AdminTeams.css";

export default function AdminTeams() {
  const [teams, setTeams] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    team_name: "",
    hackathon_id: "",
    challenge_id: "",
    leader_user_id: "",
  });

  const loadData = async () => {
    const [teamsRes, hackathonsRes, challengesRes, usersRes] =
      await Promise.all([
        api.get("/teams"),
        api.get("/hackathons"),
        api.get("/challenges"),
        api.get("/users"),
      ]);

    setTeams(teamsRes.data);
    setHackathons(hackathonsRes.data);
    setChallenges(challengesRes.data);
    setUsers(usersRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      team_name: "",
      hackathon_id: "",
      challenge_id: "",
      leader_user_id: "",
    });
  };

  const getHackathonTitle = (id) =>
    hackathons.find((h) => h.hackathon_id === id)?.title || `Hackathon #${id}`;

  const getChallengeTitle = (id) =>
    challenges.find((c) => c.challenge_id === id)?.title || `Challenge #${id}`;

  const getLeaderName = (id) =>
    users.find((u) => u.user_id === id)?.full_name || `User #${id}`;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      team_name: form.team_name,
      hackathon_id: Number(form.hackathon_id),
      challenge_id: Number(form.challenge_id),
      leader_user_id: Number(form.leader_user_id),
    };

    if (editingId) {
      await api.put(`/teams/${editingId}`, payload);
      alert("Team updated");
    } else {
      await api.post("/teams", payload);
      alert("Team created");
    }

    resetForm();
    loadData();
  };

  const handleEdit = (item) => {
    setEditingId(item.team_id);
    setForm({
      team_name: item.team_name || "",
      hackathon_id: item.hackathon_id || "",
      challenge_id: item.challenge_id || "",
      leader_user_id: item.leader_user_id || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this team?")) return;

    try {
      await api.delete(`/teams/${id}`);
      alert("Team deleted");
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="admin-teams-page">
      <div className="admin-teams-bg">
        <div className="admin-teams-grid" />
        <div className="admin-teams-glow glow-one" />
        <div className="admin-teams-glow glow-two" />
      </div>

      <motion.div
        className="admin-teams-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Team Control</span>
        <h1>Manage Teams</h1>
        <p>Create, update and monitor teams across hackathons and challenges.</p>
      </motion.div>

      <motion.form
        className="team-form-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="team-form-heading">
          <div className="team-form-icon">
            {editingId ? <FaEdit /> : <FaPlus />}
          </div>
          <div>
            <span>{editingId ? "Edit Team" : "New Team"}</span>
            <h2>{editingId ? "Update Team" : "Create Team"}</h2>
          </div>
        </div>

        <div className="team-form-grid">
          <input
            placeholder="Team Name"
            value={form.team_name}
            onChange={(e) => setForm({ ...form, team_name: e.target.value })}
            required
          />

          <select
            value={form.hackathon_id}
            onChange={(e) =>
              setForm({ ...form, hackathon_id: e.target.value })
            }
            required
          >
            <option value="">Select Hackathon</option>
            {hackathons.map((item) => (
              <option key={item.hackathon_id} value={item.hackathon_id}>
                {item.title}
              </option>
            ))}
          </select>

          <select
            value={form.challenge_id}
            onChange={(e) =>
              setForm({ ...form, challenge_id: e.target.value })
            }
            required
          >
            <option value="">Select Challenge</option>
            {challenges.map((item) => (
              <option key={item.challenge_id} value={item.challenge_id}>
                {item.title}
              </option>
            ))}
          </select>

          <select
            value={form.leader_user_id}
            onChange={(e) =>
              setForm({ ...form, leader_user_id: e.target.value })
            }
            required
          >
            <option value="">Select Leader</option>
            {users.map((user) => (
              <option key={user.user_id} value={user.user_id}>
                {user.full_name} ({user.role})
              </option>
            ))}
          </select>
        </div>

        <div className="team-form-actions">
          <button type="submit">
            {editingId ? <FaEdit /> : <FaPlus />}
            {editingId ? "Update Team" : "Create Team"}
          </button>

          {editingId && (
            <button type="button" className="team-cancel-btn" onClick={resetForm}>
              <FaTimes /> Cancel
            </button>
          )}
        </div>
      </motion.form>

      <div className="team-record-grid">
        {teams.map((item, index) => (
          <motion.div
            className="admin-team-card"
            key={item.team_id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="admin-team-top">
              <div className="admin-team-icon">
                <FaUsers />
              </div>

              <span>Team #{item.team_id}</span>
            </div>

            <h2>{item.team_name}</h2>

            <div className="team-meta-grid">
              <div>
                <FaRocket />
                <span>Hackathon</span>
                <strong>{getHackathonTitle(item.hackathon_id)}</strong>
              </div>

              <div>
                <FaCode />
                <span>Challenge</span>
                <strong>{getChallengeTitle(item.challenge_id)}</strong>
              </div>

              <div>
                <FaUserTie />
                <span>Leader</span>
                <strong>{getLeaderName(item.leader_user_id)}</strong>
              </div>
            </div>

            <div className="team-card-actions">
              <button onClick={() => handleEdit(item)}>
                <FaEdit /> Edit
              </button>

              <button
                className="team-delete-btn"
                onClick={() => handleDelete(item.team_id)}
              >
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {teams.length === 0 && (
        <div className="empty-admin-teams">
          <FaUsers />
          <h2>No teams found</h2>
          <p>Create the first team from the form above.</p>
        </div>
      )}
    </div>
  );
}