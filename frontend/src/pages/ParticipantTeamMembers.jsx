import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaUserPlus,
  FaTrash,
  FaUserShield,
  FaPaperPlane,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantTeamMembers.css";

export default function ParticipantTeamMembers() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);

  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [form, setForm] = useState({
    requested_user_id: "",
    member_role: "",
  });

  const loadData = async () => {
    const [teamsRes, usersRes, membersRes] = await Promise.all([
      api.get("/teams"),
      api.get("/users"),
      api.get("/team-members"),
    ]);

    setTeams(teamsRes.data.filter((t) => t.leader_user_id === user.user_id));

    setUsers(
      usersRes.data.filter(
        (u) => u.role === "Participant" && u.user_id !== user.user_id
      )
    );

    setTeamMembers(membersRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSendRequest = async (e) => {
    e.preventDefault();

    try {
      await api.post("/team-member-requests", {
        team_id: Number(selectedTeamId),
        requested_user_id: Number(form.requested_user_id),
        requested_by_user_id: user.user_id,
        member_role: form.member_role,
      });

      alert("Member request sent successfully");

      setForm({
        requested_user_id: "",
        member_role: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Request failed");
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm("Remove this member?")) return;

    await api.delete(`/team-members/${memberId}`);
    alert("Member removed");
    loadData();
  };

  const filteredMembers = teamMembers.filter(
    (m) => m.team_id === Number(selectedTeamId)
  );

  const selectedTeam = teams.find(
    (team) => team.team_id === Number(selectedTeamId)
  );

  return (
    <div className="participant-members-page">
      <div className="participant-members-bg">
        <div className="participant-members-grid" />
        <div className="participant-members-glow glow-one" />
        <div className="participant-members-glow glow-two" />
      </div>

      <motion.div
        className="participant-members-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Team Operations</span>
        <h1>Manage Team Members</h1>
        <p>
          Select your team, invite participants, assign roles and manage accepted
          members.
        </p>
      </motion.div>

      <motion.div
        className="members-control-panel"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
      >
        <div className="control-title">
          <div className="control-icon">
            <FaUsers />
          </div>
          <div>
            <h2>Select Team</h2>
            <p>Only teams created by you are shown here.</p>
          </div>
        </div>

        <select
          value={selectedTeamId}
          onChange={(e) => setSelectedTeamId(e.target.value)}
        >
          <option value="">Select Team</option>

          {teams.map((team) => (
            <option key={team.team_id} value={team.team_id}>
              {team.team_name}
            </option>
          ))}
        </select>
      </motion.div>

      {selectedTeamId && (
        <div className="members-dashboard-grid">
          <motion.form
            className="invite-member-card"
            onSubmit={handleSendRequest}
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="card-heading">
              <div className="card-icon">
                <FaUserPlus />
              </div>
              <div>
                <span>{selectedTeam?.team_name}</span>
                <h2>Send Member Request</h2>
              </div>
            </div>

            <select
              value={form.requested_user_id}
              onChange={(e) =>
                setForm({ ...form, requested_user_id: e.target.value })
              }
              required
            >
              <option value="">Select Member</option>

              {users.map((u) => (
                <option key={u.user_id} value={u.user_id}>
                  {u.full_name} - {u.email}
                </option>
              ))}
            </select>

            <input
              placeholder="Member Role e.g. Frontend Developer"
              value={form.member_role}
              onChange={(e) =>
                setForm({ ...form, member_role: e.target.value })
              }
              required
            />

            <button type="submit">
              <FaPaperPlane /> Send Request
            </button>
          </motion.form>

          <motion.div
            className="accepted-members-card"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="card-heading">
              <div className="card-icon">
                <FaUserShield />
              </div>
              <div>
                <span>Accepted Members</span>
                <h2>{filteredMembers.length} Team Members</h2>
              </div>
            </div>

            {filteredMembers.length === 0 ? (
              <div className="empty-members">
                <FaUsers />
                <h3>No accepted members yet</h3>
                <p>Accepted team members will appear here.</p>
              </div>
            ) : (
              <div className="member-list">
                {filteredMembers.map((member, index) => {
                  const memberUser = users.find(
                    (u) => u.user_id === member.user_id
                  );

                  return (
                    <motion.div
                      className="member-row"
                      key={member.member_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <div className="member-avatar">
                        {(memberUser?.full_name || "U").charAt(0)}
                      </div>

                      <div>
                        <h3>
                          {memberUser?.full_name || `User ID: ${member.user_id}`}
                        </h3>
                        <p>{member.member_role}</p>
                      </div>

                      <button
                        onClick={() => handleRemoveMember(member.member_id)}
                      >
                        <FaTrash />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}

      {!selectedTeamId && (
        <motion.div
          className="members-empty-state"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FaUsers />
          <h2>Select a team to manage members</h2>
          <p>After selecting a team, invitation and member controls will appear.</p>
        </motion.div>
      )}
    </div>
  );
}