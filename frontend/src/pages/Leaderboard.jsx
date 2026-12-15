import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCrown, FaMedal, FaTrophy, FaSyncAlt } from "react-icons/fa";
import { api } from "../api/api";
import "./Leaderboard.css";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/leaderboard?t=${Date.now()}`);
      console.log("Leaderboard data:", res.data);
      setLeaderboard(res.data || []);
    } catch (error) {
      console.error("Leaderboard load failed:", error);
      alert("Leaderboard load failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-bg">
        <div className="leaderboard-grid" />
        <div className="leaderboard-glow glow-a" />
        <div className="leaderboard-glow glow-b" />
      </div>

      <motion.div
        className="leaderboard-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Final Results</span>
        <h1>Hackathon Leaderboard</h1>
        <p>Final ranking based on judges’ average scores.</p>

        <button className="refresh-rank-btn" onClick={loadLeaderboard}>
          <FaSyncAlt /> Refresh
        </button>
      </motion.div>

      {loading ? (
        <div className="ranking-panel">
          <p className="empty-rank">Loading leaderboard...</p>
        </div>
      ) : leaderboard.length === 0 ? (
        <div className="ranking-panel">
          <p className="empty-rank">No leaderboard records found.</p>
        </div>
      ) : (
        <>
          <div className="podium-grid">
            {topThree.map((item, index) => (
              <motion.div
                className={`podium-card rank-${index + 1}`}
                key={`${item.team_name}-${index}`}
                initial={{ opacity: 0, y: 45, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="podium-rank">
                  {index === 0 ? <FaCrown /> : <FaMedal />}
                  <strong>#{index + 1}</strong>
                </div>

                <h2>{item.team_name}</h2>
                <p>{item.project_title}</p>

                <div className="score-circle">
                  {Number(item.average_score || 0).toFixed(2)}
                </div>

                {index === 0 && (
                  <span className="winner-badge">Winner Team</span>
                )}
              </motion.div>
            ))}
          </div>

          <div className="ranking-panel">
            <h2>
              <FaTrophy /> Complete Ranking
            </h2>

            <div className="ranking-list">
              {leaderboard.map((item, index) => (
                <motion.div
                  className="ranking-row"
                  key={`${item.team_name}-${item.project_title}-${index}`}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <span className="rank-number">#{index + 1}</span>

                  <div>
                    <h3>{item.team_name}</h3>
                    <p>{item.project_title}</p>
                  </div>

                  <strong>{Number(item.average_score || 0).toFixed(2)}</strong>
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}