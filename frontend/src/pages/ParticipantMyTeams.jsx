import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaCode,
  FaUpload,
  FaUser,
  FaCrown,
  FaFolderOpen,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantMyTeams.css";

export default function ParticipantMyTeams() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [teams, setTeams] = useState([]);
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  const loadData = async () => {
    const [teamsRes, membersRes, usersRes, challengesRes, submissionsRes] =
      await Promise.all([
        api.get("/teams"),
        api.get("/team-members"),
        api.get("/users"),
        api.get("/challenges"),
        api.get("/submissions"),
      ]);

    setTeams(teamsRes.data.filter((t) => t.leader_user_id === user.user_id));
    setMembers(membersRes.data);
    setUsers(usersRes.data);
    setChallenges(challengesRes.data);
    setSubmissions(submissionsRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="my-teams-page">
      <div className="my-teams-bg">
        <div className="my-teams-grid" />
        <div className="my-teams-glow glow-one" />
        <div className="my-teams-glow glow-two" />
      </div>

      <motion.div
        className="my-teams-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Team Command</span>
        <h1>My Teams</h1>
        <p>View your teams, members, assigned challenges and submitted projects.</p>
      </motion.div>

      <div className="my-teams-grid-wrap">
        {teams.map((team, index) => {
          const challenge = challenges.find(
            (c) => c.challenge_id === team.challenge_id
          );

          const teamMembers = members.filter((m) => m.team_id === team.team_id);

          const submission = submissions.find((s) => s.team_id === team.team_id);

          return (
            <motion.div
              className="my-team-card"
              key={team.team_id}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="team-card-top">
                <div className="team-icon">
                  <FaUsers />
                </div>

                <span>
                  <FaCrown /> Leader
                </span>
              </div>

              <h2>{team.team_name}</h2>

              <div className="team-info-box">
                <FaCode />
                <div>
                  <span>Challenge</span>
                  <strong>{challenge?.title || "No challenge found"}</strong>
                </div>
              </div>

              <div className="team-section">
                <h3>
                  <FaUser /> Members
                </h3>

                {teamMembers.length === 0 ? (
                  <p className="muted-text">No members added yet.</p>
                ) : (
                  <div className="member-list">
                    {teamMembers.map((member) => {
                      const memberUser = users.find(
                        (u) => u.user_id === member.user_id
                      );

                      return (
                        <div className="member-pill" key={member.member_id}>
                          <span>{memberUser?.full_name || "Unknown User"}</span>
                          <strong>{member.member_role}</strong>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="team-section">
                <h3>
                  <FaUpload /> Submission
                </h3>

                {submission ? (
                  <div className="submission-box">
                    <h4>{submission.project_title}</h4>
                    <p>{submission.project_description}</p>
                  </div>
                ) : (
                  <p className="muted-text">No project submitted yet.</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {teams.length === 0 && (
        <div className="empty-my-teams">
          <FaFolderOpen />
          <h2>No teams found</h2>
          <p>Your created teams will appear here.</p>
        </div>
      )}
    </div>
  );
}