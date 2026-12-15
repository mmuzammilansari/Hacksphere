import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGavel, FaStar, FaUpload, FaArrowRight } from "react-icons/fa";
import "./DashboardHome.css";

export default function JudgeDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-home judge-home">
      <div className="dashboard-bg">
        <div className="dashboard-grid" />
        <div className="dashboard-glow glow-one" />
        <div className="dashboard-glow glow-two" />
      </div>

      <motion.div
        className="dashboard-hero"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Judge Portal</span>
        <h1>Judge Dashboard</h1>
        <p>Welcome, {user?.full_name || "Judge"}. Review submissions and manage your scores.</p>
      </motion.div>

      <div className="dashboard-action-grid">
        <motion.div
          className="dashboard-action-card"
          whileHover={{ y: -10, scale: 1.03 }}
        >
          <div className="action-icon">
            <FaUpload />
          </div>
          <h2>Review Submissions</h2>
          <p>Open submitted projects, review details, and submit judging scores.</p>
          <Link to="/judge/submissions">
            Review Now <FaArrowRight />
          </Link>
        </motion.div>

        <motion.div
          className="dashboard-action-card"
          whileHover={{ y: -10, scale: 1.03 }}
        >
          <div className="action-icon">
            <FaStar />
          </div>
          <h2>My Scores</h2>
          <p>View and edit the scores you have already submitted.</p>
          <Link to="/judge/scores">
            View Scores <FaArrowRight />
          </Link>
        </motion.div>

        <motion.div
          className="dashboard-action-card highlight-card"
          whileHover={{ y: -10, scale: 1.03 }}
        >
          <div className="action-icon">
            <FaGavel />
          </div>
          <h2>Fair Evaluation</h2>
          <p>Each judge can score one submission only once to keep results clean.</p>
        </motion.div>
      </div>
    </div>
  );
}