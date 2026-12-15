import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaPlayCircle,
  FaEdit,
  FaTrash,
  FaCode,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantMySubmissions.css";

export default function ParticipantMySubmissions() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [teams, setTeams] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    team_id: "",
    challenge_id: "",
    project_title: "",
    project_description: "",
    github_link: "",
    demo_link: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [teamsRes, submissionsRes] = await Promise.all([
      api.get("/teams"),
      api.get("/submissions"),
    ]);

    const myTeams = teamsRes.data.filter(
      (team) => team.leader_user_id === user.user_id
    );

    const myTeamIds = myTeams.map((team) => team.team_id);

    const mySubmissions = submissionsRes.data.filter((submission) =>
      myTeamIds.includes(submission.team_id)
    );

    setTeams(myTeams);
    setSubmissions(mySubmissions);
  };

  const handleEdit = (item) => {
    setEditingId(item.submission_id);

    setForm({
      team_id: item.team_id,
      challenge_id: item.challenge_id,
      project_title: item.project_title,
      project_description: item.project_description,
      github_link: item.github_link,
      demo_link: item.demo_link,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.put(`/submissions/${editingId}`, {
      team_id: Number(form.team_id),
      challenge_id: Number(form.challenge_id),
      project_title: form.project_title,
      project_description: form.project_description,
      github_link: form.github_link,
      demo_link: form.demo_link,
    });

    alert("Submission updated");

    setEditingId(null);

    setForm({
      team_id: "",
      challenge_id: "",
      project_title: "",
      project_description: "",
      github_link: "",
      demo_link: "",
    });

    loadData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/submissions/${id}`);
    loadData();
  };

  return (
    <div className="my-submissions-page">
      <div className="submission-header">
        <span>Projects</span>
        <h1>My Submissions</h1>
        <p>Manage, edit and track your submitted projects.</p>
      </div>

      {editingId && (
        <motion.form
          className="edit-submission-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>Edit Submission</h2>

          <input
            value={form.project_title}
            placeholder="Project Title"
            onChange={(e) =>
              setForm({ ...form, project_title: e.target.value })
            }
          />

          <textarea
            rows="5"
            value={form.project_description}
            placeholder="Project Description"
            onChange={(e) =>
              setForm({
                ...form,
                project_description: e.target.value,
              })
            }
          />

          <input
            value={form.github_link}
            placeholder="Github Link"
            onChange={(e) =>
              setForm({ ...form, github_link: e.target.value })
            }
          />

          <input
            value={form.demo_link}
            placeholder="Demo Link"
            onChange={(e) =>
              setForm({ ...form, demo_link: e.target.value })
            }
          />

          <div className="edit-buttons">
            <button className="update-btn">Update</button>

            <button
              type="button"
              className="cancel-btn"
              onClick={() => setEditingId(null)}
            >
              Cancel
            </button>
          </div>
        </motion.form>
      )}

      <div className="submission-grid">
        {submissions.map((item, index) => {
          const team = teams.find((t) => t.team_id === item.team_id);

          return (
            <motion.div
              className="submission-card"
              key={item.submission_id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-icon">
                <FaCode />
              </div>

              <h2>{item.project_title}</h2>

              <span className="team-name">
                Team: {team?.team_name}
              </span>

              <p>{item.project_description}</p>

              <div className="submission-links">
                <a href={item.github_link} target="_blank">
                  <FaGithub /> Github
                </a>

                <a href={item.demo_link} target="_blank">
                  <FaPlayCircle /> Demo
                </a>
              </div>

              <div className="submission-actions">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(item)}
                >
                  <FaEdit />
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(item.submission_id)
                  }
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}