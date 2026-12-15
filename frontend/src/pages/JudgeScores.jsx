import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaEdit, FaStar, FaTimes, FaCheck } from "react-icons/fa";
import { api } from "../api/api";
import "./JudgeScores.css";

export default function JudgeScores() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [scores, setScores] = useState([]);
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
    const [scoresRes, judgesRes] = await Promise.all([
      api.get("/scores"),
      api.get("/judges"),
    ]);

    const loggedJudge = judgesRes.data.find((j) => j.user_id === user.user_id);

    if (loggedJudge) {
      setScores(
        scoresRes.data.filter(
          (score) => score.judge_id === loggedJudge.judge_id
        )
      );
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (score) => {
    setEditingId(score.score_id);

    setForm({
      submission_id: score.submission_id,
      judge_id: score.judge_id,
      innovation_score: score.innovation_score,
      technical_score: score.technical_score,
      presentation_score: score.presentation_score,
      feedback: score.feedback || "",
    });
  };

  const cancelEdit = () => {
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

  const handleUpdate = async (e) => {
    e.preventDefault();

    await api.put(`/scores/${editingId}`, {
      submission_id: Number(form.submission_id),
      judge_id: Number(form.judge_id),
      innovation_score: Number(form.innovation_score),
      technical_score: Number(form.technical_score),
      presentation_score: Number(form.presentation_score),
      feedback: form.feedback,
    });

    alert("Score updated");
    cancelEdit();
    loadData();
  };

  return (
    <div className="judge-scores-page">
      <div className="judge-score-bg">
        <div className="judge-score-grid" />
        <div className="judge-score-glow glow-one" />
        <div className="judge-score-glow glow-two" />
      </div>

      <motion.div
        className="judge-score-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Judge Score Records</span>
        <h1>My Scores</h1>
        <p>View and edit the evaluations you have submitted.</p>
      </motion.div>

      <div className="score-card-grid">
        {scores.length === 0 ? (
          <div className="empty-score-card">
            <FaStar />
            <h2>No scores submitted yet</h2>
            <p>Your submitted evaluations will appear here.</p>
          </div>
        ) : (
          scores.map((item, index) => (
            <motion.div
              className="score-record-card"
              key={item.score_id}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="score-record-top">
                <div className="score-record-icon">
                  <FaStar />
                </div>
                <span>Submission #{item.submission_id}</span>
              </div>

              <div className="score-breakdown">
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

              <div className="total-score-box">
                <span>Total Score</span>
                <strong>{item.total_score}</strong>
              </div>

              <p className="feedback-text">
                {item.feedback || "No feedback provided."}
              </p>

              <button className="edit-score-btn" onClick={() => handleEdit(item)}>
                <FaEdit /> Edit Score
              </button>
            </motion.div>
          ))
        )}
      </div>

      {editingId && (
        <motion.div
          className="edit-score-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.form
            className="edit-score-modal"
            onSubmit={handleUpdate}
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <button type="button" className="close-edit" onClick={cancelEdit}>
              <FaTimes />
            </button>

            <span>Edit Evaluation</span>
            <h2>Submission #{form.submission_id}</h2>

            <div className="edit-score-inputs">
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

            <div className="edit-actions">
              <button type="submit" className="update-score-btn">
                <FaCheck /> Update Score
              </button>

              <button type="button" className="cancel-score-btn" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </div>
  );
}