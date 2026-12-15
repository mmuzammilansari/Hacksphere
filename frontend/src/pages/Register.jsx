import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaUserShield, FaArrowRight } from "react-icons/fa";
import toast from "react-hot-toast";
import { api } from "../api/api";
import "./Auth.css";

export default function Register() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "Participant",
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/register", form);
      toast.success(res.data.message || "User registered successfully");

      setForm({
        full_name: "",
        email: "",
        password: "",
        role: "Participant",
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-grid" />
        <div className="auth-glow glow-one" />
        <div className="auth-glow glow-two" />
      </div>

      <div className="auth-shell">
        <div className="auth-copy">
          <span>Join The Arena</span>
          <h1>Create Your Access</h1>
          <p>Register as a participant or judge and enter the HackSphere platform.</p>
        </div>

        <form className="auth-card" onSubmit={handleRegister}>
          <span>New Account</span>
          <h2>Register</h2>

          <label>
            <FaUser />
            <input
              placeholder="Full Name"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              required
            />
          </label>

          <label>
            <FaEnvelope />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>

          <label>
            <FaLock />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          <label>
            <FaUserShield />
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="Participant">Participant</option>
              <option value="Judge">Judge</option>
            </select>
          </label>

          <button type="submit">
            Create Account <FaArrowRight />
          </button>

          <p>
            Already registered? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}