import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUpload,
  FaGithub,
  FaExternalLinkAlt,
  FaUsers,
  FaPaperPlane,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantSubmission.css";

export default function ParticipantSubmission() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState({
    team_id: "",
    challenge_id: "",
    project_title: "",
    project_description: "",
    github_link: "",
    demo_link: "",
  });

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    const res = await api.get("/teams");

    const myTeams = res.data.filter(
      (team) => team.leader_user_id === user.user_id
    );

    setTeams(myTeams);
  };

  const handleTeamChange = (teamId) => {
    const selectedTeam = teams.find((team) => team.team_id === Number(teamId));

    setForm({
      ...form,
      team_id: teamId,
      challenge_id: selectedTeam?.challenge_id || "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/submissions", {
      team_id: Number(form.team_id),
      challenge_id: Number(form.challenge_id),
      project_title: form.project_title,
      project_description: form.project_description,
      github_link: form.github_link,
      demo_link: form.demo_link,
    });

    alert("Project submitted successfully");

    setForm({
      team_id: "",
      challenge_id: "",
      project_title: "",
      project_description: "",
      github_link: "",
      demo_link: "",
    });
  };

  return (
    <div className="participant-submission-page">
      <div className="submission-bg">
        <div className="submission-grid-bg" />
        <div className="submission-glow glow-one" />
        <div className="submission-glow glow-two" />
      </div>

      <motion.div
        className="submission-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Project Upload</span>
        <h1>Submit Project</h1>
        <p>
          Select your team, attach your project details, and submit your final
          competition entry.
        </p>
      </motion.div>

      <div className="submission-layout">
        <motion.form
          className="submission-form-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="form-card-title">
            <div>
              <FaUpload />
            </div>
            <h2>Project Details</h2>
          </div>

          <label>
            <span>Select Team</span>
            <div className="submission-input">
              <FaUsers />
              <select
                value={form.team_id}
                onChange={(e) => handleTeamChange(e.target.value)}
                required
              >
                <option value="">Select Your Team</option>
                {teams.map((team) => (
                  <option key={team.team_id} value={team.team_id}>
                    {team.team_name}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <label>
            <span>Project Title</span>
            <input
              value={form.project_title}
              placeholder="Enter project title"
              onChange={(e) =>
                setForm({ ...form, project_title: e.target.value })
              }
              required
            />
          </label>

          <label>
            <span>Project Description</span>
            <textarea
              value={form.project_description}
              placeholder="Describe your solution, features and impact"
              onChange={(e) =>
                setForm({ ...form, project_description: e.target.value })
              }
            />
          </label>

          <label>
            <span>GitHub Link</span>
            <div className="submission-input">
              <FaGithub />
              <input
                value={form.github_link}
                placeholder="https://github.com/..."
                onChange={(e) =>
                  setForm({ ...form, github_link: e.target.value })
                }
              />
            </div>
          </label>

          <label>
            <span>Demo Link</span>
            <div className="submission-input">
              <FaExternalLinkAlt />
              <input
                value={form.demo_link}
                placeholder="https://demo-link.com"
                onChange={(e) =>
                  setForm({ ...form, demo_link: e.target.value })
                }
              />
            </div>
          </label>

          <button type="submit" className="submit-project-btn">
            <FaPaperPlane /> Submit Project
          </button>
        </motion.form>

        <motion.div
          className="submission-preview-card"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
        >
          <span>Live Preview</span>
          <h2>{form.project_title || "Project Title"}</h2>
          <p>
            {form.project_description ||
              "Your project description will appear here as you type."}
          </p>

          <div className="preview-meta">
            <div>
              <span>Team</span>
              <strong>
                {teams.find((t) => t.team_id === Number(form.team_id))
                  ?.team_name || "Not selected"}
              </strong>
            </div>

            <div>
              <span>Challenge ID</span>
              <strong>{form.challenge_id || "-"}</strong>
            </div>
          </div>

          <div className="preview-links">
            <p>
              <FaGithub /> {form.github_link || "GitHub link pending"}
            </p>
            <p>
              <FaExternalLinkAlt /> {form.demo_link || "Demo link pending"}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}