import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaBell,
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaClock,
} from "react-icons/fa";
import { api } from "../api/api";
import "./ParticipantRequests.css";

export default function ParticipantRequests() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    const res = await api.get(`/member-requests/${user.user_id}`);
    setRequests(res.data);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAccept = async (id) => {
    await api.put(`/member-requests/${id}/accept`);
    alert("Request accepted");
    loadRequests();
  };

  const handleReject = async (id) => {
    await api.put(`/member-requests/${id}/reject`);
    alert("Request rejected");
    loadRequests();
  };

  return (
    <div className="participant-requests-page">
      <div className="requests-bg">
        <div className="requests-grid" />
        <div className="requests-glow glow-one" />
        <div className="requests-glow glow-two" />
      </div>

      <motion.div
        className="requests-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Team Invitations</span>
        <h1>Team Requests</h1>
        <p>Review invitations from teams and decide whether to join or reject.</p>
      </motion.div>

      <div className="requests-grid-list">
        {requests.length === 0 ? (
          <motion.div
            className="empty-requests"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FaBell />
            <h2>No requests found</h2>
            <p>Team invitations will appear here when someone sends you a request.</p>
          </motion.div>
        ) : (
          requests.map((request, index) => (
            <motion.div
              className="request-card"
              key={request.request_id}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="request-card-top">
                <div className="request-icon">
                  <FaUsers />
                </div>

                <span className={`request-status ${request.status?.toLowerCase()}`}>
                  {request.status}
                </span>
              </div>

              <h2>{request.team_name}</h2>

              <div className="request-info">
                <div>
                  <span>Requested By</span>
                  <strong>{request.requested_by_name}</strong>
                </div>

                <div>
                  <span>Role</span>
                  <strong>{request.member_role}</strong>
                </div>

                <div>
                  <span>Status</span>
                  <strong>{request.status}</strong>
                </div>
              </div>

              {request.status === "Pending" && (
                <div className="request-actions">
                  <button
                    className="accept-request-btn"
                    onClick={() => handleAccept(request.request_id)}
                  >
                    <FaUserCheck /> Accept
                  </button>

                  <button
                    className="reject-request-btn"
                    onClick={() => handleReject(request.request_id)}
                  >
                    <FaUserTimes /> Reject
                  </button>
                </div>
              )}

              {request.status !== "Pending" && (
                <div className="processed-note">
                  <FaClock /> This request has already been processed.
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}