import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaStar,
  FaEdit,
  FaTrash,
  FaPlus,
  FaTimes,
  FaClipboardCheck,
} from "react-icons/fa";
import { api } from "../api/api";
import "./AdminScores.css";

export default function AdminScores() {
  const [scores, setScores] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [judges, setJudges] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    submission_id: "",
    judge_id: "",
    innovation_score: "",
    technical_score: "",
    presentation_score: "",
    feedback: "",
  });

  const loadData = async () => {
    const [scoresRes, submissionsRes, judgesRes] = await Promise.all([
      api.get("/scores"),
      api.get("/submissions"),
      api.get("/judges"),
    ]);

    setScores(scoresRes.data);
    setSubmissions(submissionsRes.data);
    setJudges(judgesRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      submission_id: "",
      judge_id: "",
      innovation_score: "",
      technical_score: "",
      presentation_score: "",
      feedback: "",
    });
  };

  const getSubmissionTitle = (id) =>
    submissions.find((s) => s.submission_id === id)?.project_title ||
    `Submission #${id}`;

  const getJudgeName = (id) => {
    const judge = judges.find((j) => j.judge_id === id);
    return judge?.full_name || `Judge #${id}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      submission_id: Number(form.submission_id),
      judge_id: Number(form.judge_id),
      innovation_score: Number(form.innovation_score),
      technical_score: Number(form.technical_score),
      presentation_score: Number(form.presentation_score),
      feedback: form.feedback,
    };

    if (editingId) {
      await api.put(`/scores/${editingId}`, payload);
      alert("Score updated");
    } else {
      await api.post("/scores", payload);
      alert("Score added");
    }

    resetForm();
    loadData();
  };

  const handleEdit = (item) => {
    setEditingId(item.score_id);
    setForm({
      submission_id: item.submission_id,
      judge_id: item.judge_id,
      innovation_score: item.innovation_score,
      technical_score: item.technical_score,
      presentation_score: item.presentation_score,
      feedback: item.feedback || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this score?")) return;

    await api.delete(`/scores/${id}`);
    alert("Score deleted");
    loadData();
  };

  return (
    <div className="admin-scores-page">
      <div className="admin-scores-bg">
        <div className="admin-scores-grid" />
        <div className="admin-scores-glow glow-one" />
        <div className="admin-scores-glow glow-two" />
      </div>

      <motion.div
        className="admin-scores-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Evaluation Control</span>
        <h1>Manage Scores</h1>
        <p>Create, update and monitor judging scores across all submissions.</p>
      </motion.div>

      <motion.form
        className="score-form-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="score-form-heading">
          <div className="score-form-icon">
            {editingId ? <FaEdit /> : <FaPlus />}
          </div>
          <div>
            <span>{editingId ? "Edit Evaluation" : "New Evaluation"}</span>
            <h2>{editingId ? "Update Score" : "Add Score"}</h2>
          </div>
        </div>

        <div className="score-form-grid">
          <select
            value={form.submission_id}
            onChange={(e) =>
              setForm({ ...form, submission_id: e.target.value })
            }
            required
          >
            <option value="">Select Submission</option>
            {submissions.map((item) => (
              <option key={item.submission_id} value={item.submission_id}>
                {item.project_title}
              </option>
            ))}
          </select>

          <select
            value={form.judge_id}
            onChange={(e) => setForm({ ...form, judge_id: e.target.value })}
            required
          >
            <option value="">Select Judge</option>
            {judges.map((judge) => (
              <option key={judge.judge_id} value={judge.judge_id}>
                {judge.full_name} - {judge.expertise}
              </option>
            ))}
          </select>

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

          <textarea
            placeholder="Feedback"
            value={form.feedback}
            onChange={(e) => setForm({ ...form, feedback: e.target.value })}
          />
        </div>

        <div className="score-form-actions">
          <button type="submit">
            {editingId ? <FaEdit /> : <FaPlus />}
            {editingId ? "Update Score" : "Add Score"}
          </button>

          {editingId && (
            <button type="button" className="score-cancel-btn" onClick={resetForm}>
              <FaTimes /> Cancel
            </button>
          )}
        </div>
      </motion.form>

      <div className="score-record-grid">
        {scores.map((item, index) => (
          <motion.div
            className="admin-score-card"
            key={item.score_id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="admin-score-top">
              <div className="admin-score-icon">
                <FaClipboardCheck />
              </div>

              <span>Score #{item.score_id}</span>
            </div>

            <h2>{getSubmissionTitle(item.submission_id)}</h2>
            <p className="judge-line">{getJudgeName(item.judge_id)}</p>

            <div className="score-breakdown-grid">
              <div>
                <span>Innovation</span>
                <strong>{item.innovation_score}</strong>
              </div>
              <div>
                <span>Technical</span>
                <strong>{item.technical_score}</strong>
              </div>
              <div>
                <span>Presentation</span>
                <strong>{item.presentation_score}</strong>
              </div>
            </div>

            <div className="total-score-panel">
              <FaStar />
              <span>Total Score</span>
              <strong>{item.total_score}</strong>
            </div>

            <p className="score-feedback">
              {item.feedback || "No feedback provided."}
            </p>

            <div className="score-card-actions">
              <button onClick={() => handleEdit(item)}>
                <FaEdit /> Edit
              </button>

              <button className="score-delete-btn" onClick={() => handleDelete(item.score_id)}>
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {scores.length === 0 && (
        <div className="empty-admin-scores">
          <FaStar />
          <h2>No scores found</h2>
          <p>Add the first score from the form above.</p>
        </div>
      )}
    </div>
  );
}