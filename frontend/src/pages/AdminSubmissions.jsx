import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUpload,
  FaEdit,
  FaTrash,
  FaPlus,
  FaTimes,
  FaGithub,
  FaExternalLinkAlt,
  FaUsers,
  FaCode,
} from "react-icons/fa";
import { api } from "../api/api";
import "./AdminSubmissions.css";

export default function AdminSubmissions() {
  const [submissions, setSubmissions] = useState([]);
  const [teams, setTeams] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    team_id: "",
    challenge_id: "",
    project_title: "",
    project_description: "",
    github_link: "",
    demo_link: "",
  });

  const loadData = async () => {
    const [submissionsRes, teamsRes, challengesRes] = await Promise.all([
      api.get("/submissions"),
      api.get("/teams"),
      api.get("/challenges"),
    ]);

    setSubmissions(submissionsRes.data);
    setTeams(teamsRes.data);
    setChallenges(challengesRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      team_id: "",
      challenge_id: "",
      project_title: "",
      project_description: "",
      github_link: "",
      demo_link: "",
    });
  };

  const getTeamName = (id) =>
    teams.find((team) => team.team_id === id)?.team_name || `Team #${id}`;

  const getChallengeTitle = (id) =>
    challenges.find((challenge) => challenge.challenge_id === id)?.title ||
    `Challenge #${id}`;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      team_id: Number(form.team_id),
      challenge_id: Number(form.challenge_id),
    };

    if (editingId) {
      await api.put(`/submissions/${editingId}`, payload);
      alert("Submission updated");
    } else {
      await api.post("/submissions", payload);
      alert("Submission created");
    }

    resetForm();
    loadData();
  };

  const handleEdit = (item) => {
    setEditingId(item.submission_id);

    setForm({
      team_id: item.team_id,
      challenge_id: item.challenge_id,
      project_title: item.project_title || "",
      project_description: item.project_description || "",
      github_link: item.github_link || "",
      demo_link: item.demo_link || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this submission?")) return;

    try {
      await api.delete(`/submissions/${id}`);
      alert("Submission deleted");
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="admin-submissions-page">
      <div className="admin-submissions-bg">
        <div className="admin-submissions-grid" />
        <div className="admin-submissions-glow glow-one" />
        <div className="admin-submissions-glow glow-two" />
      </div>

      <motion.div
        className="admin-submissions-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Project Control</span>
        <h1>Manage Submissions</h1>
        <p>Create, update and monitor project submissions across teams and challenges.</p>
      </motion.div>

      <motion.form
        className="submission-form-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="submission-form-heading">
          <div className="submission-form-icon">
            {editingId ? <FaEdit /> : <FaPlus />}
          </div>
          <div>
            <span>{editingId ? "Edit Project Entry" : "New Project Entry"}</span>
            <h2>{editingId ? "Update Submission" : "Create Submission"}</h2>
          </div>
        </div>

        <div className="submission-form-grid">
          <select
            value={form.team_id}
            onChange={(e) => setForm({ ...form, team_id: e.target.value })}
            required
          >
            <option value="">Select Team</option>

            {teams.map((team) => (
              <option key={team.team_id} value={team.team_id}>
                {team.team_name}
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

            {challenges.map((challenge) => (
              <option key={challenge.challenge_id} value={challenge.challenge_id}>
                {challenge.title}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Project Title"
            value={form.project_title}
            onChange={(e) =>
              setForm({ ...form, project_title: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="GitHub Link"
            value={form.github_link}
            onChange={(e) => setForm({ ...form, github_link: e.target.value })}
          />

          <input
            type="text"
            placeholder="Demo Link"
            value={form.demo_link}
            onChange={(e) => setForm({ ...form, demo_link: e.target.value })}
          />

          <textarea
            placeholder="Project Description"
            value={form.project_description}
            onChange={(e) =>
              setForm({ ...form, project_description: e.target.value })
            }
          />
        </div>

        <div className="submission-form-actions">
          <button type="submit">
            {editingId ? <FaEdit /> : <FaPlus />}
            {editingId ? "Update Submission" : "Create Submission"}
          </button>

          {editingId && (
            <button
              type="button"
              className="submission-cancel-btn"
              onClick={resetForm}
            >
              <FaTimes /> Cancel
            </button>
          )}
        </div>
      </motion.form>

      <div className="submission-record-grid">
        {submissions.map((item, index) => (
          <motion.div
            className="admin-submission-card"
            key={item.submission_id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="admin-submission-top">
              <div className="admin-submission-icon">
                <FaUpload />
              </div>

              <span>Submission #{item.submission_id}</span>
            </div>

            <h2>{item.project_title}</h2>

            <div className="submission-meta-grid">
              <div>
                <FaUsers />
                <span>Team</span>
                <strong>{getTeamName(item.team_id)}</strong>
              </div>

              <div>
                <FaCode />
                <span>Challenge</span>
                <strong>{getChallengeTitle(item.challenge_id)}</strong>
              </div>
            </div>

            <p className="submission-description">
              {item.project_description || "No description provided."}
            </p>

            <div className="submission-link-row">
              {item.github_link ? (
                <a href={item.github_link} target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>
              ) : (
                <span className="disabled-link">No GitHub</span>
              )}

              {item.demo_link ? (
                <a href={item.demo_link} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt /> Demo
                </a>
              ) : (
                <span className="disabled-link">No Demo</span>
              )}
            </div>

            <div className="submission-card-actions">
              <button onClick={() => handleEdit(item)}>
                <FaEdit /> Edit
              </button>

              <button
                className="submission-delete-btn"
                onClick={() => handleDelete(item.submission_id)}
              >
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {submissions.length === 0 && (
        <div className="empty-admin-submissions">
          <FaUpload />
          <h2>No submissions found</h2>
          <p>Create the first project submission from the form above.</p>
        </div>
      )}
    </div>
  );
}