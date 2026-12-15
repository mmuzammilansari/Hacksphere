import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaRocket,
  FaCode,
  FaKey,
  FaPlusCircle,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantTeam.css";

export default function ParticipantTeam() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [hackathons, setHackathons] = useState([]);
  const [challenges, setChallenges] = useState([]);

  const [form, setForm] = useState({
    team_name: "",
    hackathon_id: "",
    challenge_id: "",
    registration_code: "",
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/teams", {
        team_name: form.team_name,
        hackathon_id: Number(form.hackathon_id),
        challenge_id: Number(form.challenge_id),
        leader_user_id: user.user_id,
        registration_code: form.registration_code,
      });

      alert("Team created successfully");

      setForm({
        team_name: "",
        hackathon_id: "",
        challenge_id: "",
        registration_code: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Team creation failed");
    }
  };

  return (
    <div className="participant-team-page">
      <div className="team-bg">
        <div className="team-grid"></div>
        <div className="team-glow glow-one"></div>
        <div className="team-glow glow-two"></div>
      </div>

      <motion.div
        className="team-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Create Team</span>
        <h1>Build Your Dream Team</h1>
        <p>
          Select a hackathon, choose a challenge and create your team to begin
          competing.
        </p>
      </motion.div>

      <motion.form
        className="team-form-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="input-group">
          <FaUsers />
          <input
            placeholder="Team Name"
            value={form.team_name}
            onChange={(e) =>
              setForm({ ...form, team_name: e.target.value })
            }
            required
          />
        </div>

        <div className="input-group">
          <FaRocket />
          <select
            value={form.hackathon_id}
            onChange={(e) =>
              setForm({
                ...form,
                hackathon_id: e.target.value,
                challenge_id: "",
              })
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
        </div>

        <div className="input-group">
          <FaCode />
          <select
            value={form.challenge_id}
            onChange={(e) =>
              setForm({ ...form, challenge_id: e.target.value })
            }
            required
          >
            <option value="">Select Challenge</option>

            {challenges
              .filter(
                (c) => Number(c.hackathon_id) === Number(form.hackathon_id)
              )
              .map((item) => (
                <option key={item.challenge_id} value={item.challenge_id}>
                  {item.title}
                </option>
              ))}
          </select>
        </div>

        <div className="input-group">
          <FaKey />
          <input
            placeholder="Registration Code"
            value={form.registration_code}
            onChange={(e) =>
              setForm({ ...form, registration_code: e.target.value })
            }
            required
          />
        </div>

        <button className="create-team-btn">
          <FaPlusCircle />
          Create Team
        </button>
      </motion.form>
    </div>
  );
}