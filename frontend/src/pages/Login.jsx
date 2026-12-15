import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import toast from "react-hot-toast";
import { api } from "../api/api";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/login", form);
      const user = res.data.user;

      localStorage.setItem("user", JSON.stringify(user));
      toast.success("Login successful");

      if (user.role === "Admin") navigate("/admin");
      else if (user.role === "Judge") navigate("/judge");
      else navigate("/participant");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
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
          <span>Welcome Back</span>
          <h1>Enter HackSphere</h1>
          <p>Access your command center and continue your competition journey.</p>
        </div>

        <form className="auth-card" onSubmit={handleLogin}>
          <span>Secure Login</span>
          <h2>Login</h2>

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

          <button type="submit">
            Login <FaArrowRight />
          </button>

          <p>
            New to HackSphere? <Link to="/register">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}


// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaEnvelope, FaLock, FaRocket } from "react-icons/fa";
// import { motion } from "framer-motion";
// import { api } from "../api/api";
// import AnimatedBackground from "../components/effects/AnimatedBackground";
// import "./Auth.css";

// export default function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const res = await api.post("/login", form);
//       const user = res.data.user;

//       localStorage.setItem("user", JSON.stringify(user));

//       if (user.role === "Admin") navigate("/admin");
//       else if (user.role === "Judge") navigate("/judge");
//       else navigate("/participant");
//     } catch (err) {
//       setError(err?.response?.data?.message || "Login failed. Check email or password.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <AnimatedBackground />

//       <motion.div
//         className="auth-card"
//         initial={{ opacity: 0, y: 45, scale: 0.96 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//         transition={{ duration: 0.65 }}
//       >
//         <div className="auth-logo">
//           <FaRocket />
//         </div>

//         <span className="auth-badge">Secure Access</span>
//         <h1>Welcome Back</h1>
//         <p>Login to enter your HackSphere command center.</p>

//         {error && <div className="auth-error">{error}</div>}

//         <form onSubmit={handleLogin} className="auth-form">
//           <div className="auth-input">
//             <FaEnvelope />
//             <input
//               type="email"
//               placeholder="Email address"
//               value={form.email}
//               required
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//             />
//           </div>

//           <div className="auth-input">
//             <FaLock />
//             <input
//               type="password"
//               placeholder="Password"
//               value={form.password}
//               required
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//             />
//           </div>

//           <button type="submit" className="auth-btn" disabled={loading}>
//             {loading ? "Authenticating..." : "Login"}
//           </button>
//         </form>

//         <div className="auth-switch">
//           New to HackSphere? <Link to="/register">Create account</Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// }