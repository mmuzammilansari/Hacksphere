import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaRocket,
  FaCode,
  FaCalendarAlt,
  FaFlag,
  FaLayerGroup,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantHackathons.css";

export default function ParticipantHackathons() {
  const [hackathons, setHackathons] = useState([]);
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [hackathonsRes, challengesRes] = await Promise.all([
      api.get("/hackathons"),
      api.get("/challenges"),
    ]);

    setHackathons(hackathonsRes.data);
    setChallenges(challengesRes.data);
  };

  return (
    <div className="participant-hackathons-page">
      <div className="participant-hackathons-bg">
        <div className="participant-hackathons-grid" />
        <div className="participant-hackathons-glow glow-one" />
        <div className="participant-hackathons-glow glow-two" />
      </div>

      <motion.div
        className="participant-hackathons-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Competition Arena</span>
        <h1>Available Hackathons</h1>
        <p>Explore active hackathons, themes, challenges and difficulty levels.</p>
      </motion.div>

      <div className="hackathon-card-grid">
        {hackathons.map((hackathon, index) => {
          const relatedChallenges = challenges.filter(
            (c) => c.hackathon_id === hackathon.hackathon_id
          );

          return (
            <motion.div
              className="participant-hackathon-card"
              key={hackathon.hackathon_id}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="hackathon-card-top">
                <div className="hackathon-icon">
                  <FaRocket />
                </div>

                <span className={`status-pill ${hackathon.status?.toLowerCase()}`}>
                  {hackathon.status}
                </span>
              </div>

              <h2>{hackathon.title}</h2>

              <div className="hackathon-meta">
                <div>
                  <FaLayerGroup />
                  <span>Theme</span>
                  <strong>{hackathon.theme}</strong>
                </div>

                <div>
                  <FaFlag />
                  <span>Challenges</span>
                  <strong>{relatedChallenges.length}</strong>
                </div>
              </div>

              <div className="challenge-section">
                <h3>
                  <FaCode /> Challenges
                </h3>

                {relatedChallenges.length === 0 ? (
                  <p className="no-challenge">No challenges added yet.</p>
                ) : (
                  <div className="challenge-list">
                    {relatedChallenges.map((challenge) => (
                      <div className="challenge-mini-card" key={challenge.challenge_id}>
                        <div>
                          <h4>{challenge.title}</h4>
                          <p>{challenge.description}</p>
                        </div>

                        <div className="challenge-tags">
                          <span>{challenge.category}</span>
                          <strong>{challenge.difficulty_level}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {hackathons.length === 0 && (
        <div className="empty-hackathons">
          <FaCalendarAlt />
          <h2>No hackathons available</h2>
          <p>New competitions will appear here once they are created.</p>
        </div>
      )}
    </div>
  );
}