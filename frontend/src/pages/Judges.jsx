import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Judges() {
  const [judges, setJudges] = useState([]);
  const [judgeUsers, setJudgeUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    user_id: "",
    expertise: "",
  });

  const loadData = async () => {
    const [judgesRes, usersRes] = await Promise.all([
      api.get("/judges"),
      api.get("/judge-users"),
    ]);

    setJudges(judgesRes.data);
    setJudgeUsers(usersRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      user_id: "",
      expertise: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/judges/${editingId}`, {
        user_id: Number(form.user_id),
        expertise: form.expertise,
      });

      alert("Judge updated successfully");
    } else {
      await api.post("/judges", {
        user_id: Number(form.user_id),
        expertise: form.expertise,
      });

      alert("Judge added successfully");
    }

    resetForm();
    loadData();
  };

  const handleEdit = (judge) => {
    setEditingId(judge.judge_id);
    setForm({
      user_id: judge.user_id,
      expertise: judge.expertise || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this judge?")) return;

    try {
      await api.delete(`/judges/${id}`);
      alert("Judge deleted successfully");
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="page-shell">
      <div className="page-container">
        <h1 className="page-title">Manage Judges</h1>
        <p className="page-subtitle">
          Add, update, delete and view full judge information.
        </p>

        <div className="panel">
          <form className="premium-form" onSubmit={handleSubmit}>
            <select
              value={form.user_id}
              onChange={(e) => setForm({ ...form, user_id: e.target.value })}
              required
            >
              <option value="">Select Judge User</option>

              {judgeUsers.map((user) => (
                <option key={user.user_id} value={user.user_id}>
                  {user.full_name} - {user.email}
                </option>
              ))}
            </select>

            <input
              placeholder="Expertise e.g. AI, Web Development, Database"
              value={form.expertise}
              onChange={(e) => setForm({ ...form, expertise: e.target.value })}
              required
            />

            <button className="primary-action" type="submit">
              {editingId ? "Update Judge" : "Add Judge"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="panel" style={{ marginTop: "24px" }}>
          <table className="premium-table">
            <thead>
              <tr>
                <th>Judge ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>User ID</th>
                <th>Expertise</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {judges.map((judge) => (
                <tr key={judge.judge_id}>
                  <td>{judge.judge_id}</td>
                  <td>{judge.full_name}</td>
                  <td>{judge.email}</td>
                  <td>{judge.user_id}</td>
                  <td>{judge.expertise}</td>
                  <td>
                    <button onClick={() => handleEdit(judge)}>Edit</button>
                    <button onClick={() => handleDelete(judge.judge_id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {judges.length === 0 && (
                <tr>
                  <td colSpan="6">No judges found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}