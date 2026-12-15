import { useEffect, useState } from "react";
import { api } from "../api/api";
import "./AdminChallenges.css";
export default function AdminChallenges() {
  const [challenges, setChallenges] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    hackathon_id: "",
    title: "",
    category: "",
    difficulty_level: "Medium",
    description: "",
  });

  const loadData = async () => {
    const challengesRes = await api.get("/challenges");
    const hackathonsRes = await api.get("/hackathons");

    setChallenges(challengesRes.data);
    setHackathons(hackathonsRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      hackathon_id: "",
      title: "",
      category: "",
      difficulty_level: "Medium",
      description: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      hackathon_id: Number(form.hackathon_id),
    };

    if (editingId) {
      await api.put(`/challenges/${editingId}`, payload);
      alert("Challenge updated");
    } else {
      await api.post("/challenges", payload);
      alert("Challenge created");
    }

    resetForm();
    loadData();
  };

  const handleEdit = (item) => {
    setEditingId(item.challenge_id);
    setForm({
      hackathon_id: item.hackathon_id,
      title: item.title,
      category: item.category,
      difficulty_level: item.difficulty_level,
      description: item.description,
    });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/challenges/${id}`);
      alert("Challenge deleted");
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
  <div className="admin-page">
    <div className="page-header">
      <span>Competition Management</span>
      <h1>Manage Challenges</h1>
      <p>Create and control challenge tracks for every hackathon.</p>
    </div>

    <div className="glass-form">
      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <select
            value={form.hackathon_id}
            onChange={(e) =>
              setForm({ ...form, hackathon_id: e.target.value })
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

          <input
            placeholder="Challenge Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            required
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <select
            value={form.difficulty_level}
            onChange={(e) =>
              setForm({
                ...form,
                difficulty_level: e.target.value,
              })
            }
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />
        </div>

        <div className="action-buttons">
          <button className="primary-btn">
            {editingId ? "Update Challenge" : "Create Challenge"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>

    <div className="challenge-grid">
      {challenges.map((item) => (
        <div className="challenge-card" key={item.challenge_id}>
          <div className="challenge-top">
            <h2>{item.title}</h2>

            <span className={`difficulty ${item.difficulty_level.toLowerCase()}`}>
              {item.difficulty_level}
            </span>
          </div>

          <div className="info-row">
            <span>Hackathon ID</span>
            <strong>{item.hackathon_id}</strong>
          </div>

          <div className="info-row">
            <span>Category</span>
            <strong>{item.category}</strong>
          </div>

          <p className="desc">
            {item.description}
          </p>

          <div className="card-buttons">
            <button
              className="edit-btn"
              onClick={() => handleEdit(item)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => handleDelete(item.challenge_id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}