import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaRocket,
  FaEdit,
  FaTrash,
  FaCalendarAlt,
  FaKey,
  FaPlus,
  FaTimes,
} from "react-icons/fa";
import { api } from "../api/api";
import "./AdminHackathons.css";

export default function AdminHackathons() {
  const [hackathons, setHackathons] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    theme: "",
    start_date: "",
    end_date: "",
    status: "Upcoming",
    registration_code: "",
  });

  const loadHackathons = async () => {
    const res = await api.get("/hackathons");
    setHackathons(res.data);
  };

  useEffect(() => {
    loadHackathons();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      theme: "",
      start_date: "",
      end_date: "",
      status: "Upcoming",
      registration_code: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/hackathons/${editingId}`, form);
      alert("Hackathon updated");
    } else {
      await api.post("/hackathons", form);
      alert("Hackathon created");
    }

    resetForm();
    loadHackathons();
  };

  const handleEdit = (item) => {
    setEditingId(item.hackathon_id);
    setForm({
      title: item.title || "",
      theme: item.theme || "",
      start_date: item.start_date?.split("T")[0] || "",
      end_date: item.end_date?.split("T")[0] || "",
      status: item.status || "Upcoming",
      registration_code: item.registration_code || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this hackathon?")) return;

    try {
      await api.delete(`/hackathons/${id}`);
      alert("Hackathon deleted");
      loadHackathons();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="admin-hackathons-page">
      <div className="admin-hackathons-bg">
        <div className="admin-hackathons-grid" />
        <div className="admin-hackathons-glow glow-one" />
        <div className="admin-hackathons-glow glow-two" />
      </div>

      <motion.div
        className="admin-hackathons-header"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>Admin Control Room</span>
        <h1>Manage Hackathons</h1>
        <p>Create, update and manage competitions with themes, dates and access codes.</p>
      </motion.div>

      <motion.form
        className="hackathon-form-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
      >
        <div className="form-card-heading">
          <div className="form-card-icon">
            {editingId ? <FaEdit /> : <FaPlus />}
          </div>
          <div>
            <span>{editingId ? "Edit Competition" : "New Competition"}</span>
            <h2>{editingId ? "Update Hackathon" : "Create Hackathon"}</h2>
          </div>
        </div>

        <div className="hackathon-form-grid">
          <input
            placeholder="Hackathon Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <input
            placeholder="Theme"
            value={form.theme}
            onChange={(e) => setForm({ ...form, theme: e.target.value })}
            required
          />

          <input
            type="date"
            value={form.start_date}
            onChange={(e) => setForm({ ...form, start_date: e.target.value })}
            required
          />

          <input
            type="date"
            value={form.end_date}
            onChange={(e) => setForm({ ...form, end_date: e.target.value })}
            required
          />

          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="Upcoming">Upcoming</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>

          <input
            placeholder="Registration Code"
            value={form.registration_code}
            onChange={(e) =>
              setForm({ ...form, registration_code: e.target.value })
            }
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit">
            {editingId ? <FaEdit /> : <FaPlus />}
            {editingId ? "Update Hackathon" : "Create Hackathon"}
          </button>

          {editingId && (
            <button type="button" className="cancel-btn" onClick={resetForm}>
              <FaTimes /> Cancel
            </button>
          )}
        </div>
      </motion.form>

      <div className="hackathon-admin-grid">
        {hackathons.map((item, index) => (
          <motion.div
            className="admin-hackathon-card"
            key={item.hackathon_id}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div className="hackathon-card-top">
              <div className="hackathon-card-icon">
                <FaRocket />
              </div>

              <span className={`admin-status-pill ${item.status?.toLowerCase()}`}>
                {item.status}
              </span>
            </div>

            <h2>{item.title}</h2>

            <div className="hackathon-info-list">
              <div>
                <span>Theme</span>
                <strong>{item.theme}</strong>
              </div>

              <div>
                <FaCalendarAlt />
                <span>Start</span>
                <strong>{item.start_date?.split("T")[0]}</strong>
              </div>

              <div>
                <FaCalendarAlt />
                <span>End</span>
                <strong>{item.end_date?.split("T")[0]}</strong>
              </div>

              <div>
                <FaKey />
                <span>Code</span>
                <strong>{item.registration_code}</strong>
              </div>
            </div>

            <div className="card-actions">
              <button onClick={() => handleEdit(item)}>
                <FaEdit /> Edit
              </button>

              <button className="delete-btn" onClick={() => handleDelete(item.hackathon_id)}>
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {hackathons.length === 0 && (
        <div className="empty-admin-hackathons">
          <FaRocket />
          <h2>No hackathons found</h2>
          <p>Create your first competition from the form above.</p>
        </div>
      )}
    </div>
  );
}