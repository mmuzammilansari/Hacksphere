import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaGavel,
  FaStar,
  FaTimes,
} from "react-icons/fa";
import { api } from "../api/api";
import "./JudgeSubmissions.css";

export default function JudgeSubmissions() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [submissions, setSubmissions] = useState([]);
  const [judge, setJudge] = useState(null);

  const [form, setForm] = useState({
    submission_id: "",
    project_title: "",
    innovation_score: "",
    technical_score: "",
    presentation_score: "",
    feedback: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [submissionsRes, judgesRes] = await Promise.all([
      api.get("/submissions"),
      api.get("/judges"),
    ]);

    setSubmissions(submissionsRes.data);

    const loggedJudge = judgesRes.data.find((j) => j.user_id === user.user_id);
    setJudge(loggedJudge);
  };

  const handleScore = (submission) => {
    setForm({
      submission_id: submission.submission_id,
      project_title: submission.project_title,
      innovation_score: "",
      technical_score: "",
      presentation_score: "",
      feedback: "",
    });
  };

  const resetForm = () => {
    setForm({
      submission_id: "",
      project_title: "",
      innovation_score: "",
      technical_score: "",
      presentation_score: "",
      feedback: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!judge) {
      alert("Judge profile not found");
      return;
    }

    try {
      await api.post("/scores", {
        submission_id: Number(form.submission_id),
        judge_id: judge.judge_id,
        innovation_score: Number(form.innovation_score),
        technical_score: Number(form.technical_score),
        presentation_score: Number(form.presentation_score),
        feedback: form.feedback,
      });

      alert("Score submitted successfully");
      resetForm();
    } catch (error) {
      alert(error.response?.data?.message || "Score submit failed");
    }
  };

  return (
    <div className="judge-submissions-page">
      <div className="judge-bg">
        <div className="judge-grid" />
        <div className="judge-glow glow-one" />
        <div className="judge-glow glow-two" />
      </div>

      <motion.div
        className="judge-page-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Judge Evaluation Panel</span>
        <h1>Review Submissions</h1>
        <p>Open projects, inspect links, and submit scores for each submission.</p>
      </motion.div>

      <div className="submission-grid">
        {submissions.map((item, index) => (
          <motion.div
            className="submission-card"
            key={item.submission_id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="submission-top">
              <div className="submission-icon">
                <FaGavel />
              </div>
              <span>Submission #{item.submission_id}</span>
            </div>

            <h2>{item.project_title}</h2>
            <p>{item.project_description}</p>

            <div className="submission-meta">
              <div>
                <span>Team ID</span>
                <strong>{item.team_id}</strong>
              </div>
              <div>
                <span>Challenge ID</span>
                <strong>{item.challenge_id}</strong>
              </div>
            </div>

            <div className="submission-links">
              {item.github_link && (
                <a href={item.github_link} target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>
              )}

              {item.demo_link && (
                <a href={item.demo_link} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt /> Demo
                </a>
              )}
            </div>

            <button onClick={() => handleScore(item)} className="score-btn">
              <FaStar /> Give Score
            </button>
          </motion.div>
        ))}
      </div>

      {form.submission_id && (
        <motion.div
          className="score-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.form
            className="score-modal"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <button type="button" className="close-modal" onClick={resetForm}>
              <FaTimes />
            </button>

            <span>Scoring Panel</span>
            <h2>{form.project_title}</h2>
            <p>Submission #{form.submission_id}</p>

            <div className="score-input-grid">
              <input
                type="number"
                min="0"
                max="10"
                placeholder="Innovation Score"
                value={form.innovation_score}
                onChange={(e) =>
                  setForm({ ...form, innovation_score: e.target.value })
                }
                required
              />

              <input
                type="number"
                min="0"
                max="10"
                placeholder="Technical Score"
                value={form.technical_score}
                onChange={(e) =>
                  setForm({ ...form, technical_score: e.target.value })
                }
                required
              />

              <input
                type="number"
                min="0"
                max="10"
                placeholder="Presentation Score"
                value={form.presentation_score}
                onChange={(e) =>
                  setForm({ ...form, presentation_score: e.target.value })
                }
                required
              />
            </div>

            <textarea
              placeholder="Feedback"
              value={form.feedback}
              onChange={(e) => setForm({ ...form, feedback: e.target.value })}
            />

            <button type="submit" className="submit-score-btn">
              Submit Score
            </button>
          </motion.form>
        </motion.div>
      )}
    </div>
  );
}