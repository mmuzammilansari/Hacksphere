import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaRocket,
  FaUsers,
  FaGavel,
  FaTrophy,
  FaCode,
  FaShieldAlt,
  FaChartLine,
  FaLayerGroup,
  FaArrowRight,
} from "react-icons/fa";
import HackSphereCore from "../components/three/HackSphereCore";
import "./LandingPage.css";

const steps = [
  ["01", "Launch", "Create competitions with timelines, challenges and access codes.", <FaRocket />],
  ["02", "Build", "Participants form teams, invite members and choose challenges.", <FaUsers />],
  ["03", "Submit", "Teams upload projects, repositories and demo links.", <FaCode />],
  ["04", "Evaluate", "Judges review submissions through a focused scoring panel.", <FaGavel />],
  ["05", "Crown", "Scores generate live rankings and reveal the winning team.", <FaTrophy />],
];

const features = [
  ["Competition Hub", "Run hackathons, challenges, teams and submissions from one control room.", <FaRocket />],
  ["Team Operations", "Manage team creation, member requests, approvals and participation limits.", <FaUsers />],
  ["Judging Console", "Give judges a clean workspace for scoring, feedback and evaluation.", <FaGavel />],
  ["Live Leaderboard", "Showcase rankings, winner teams and average scores in real time.", <FaChartLine />],
];
function StepShape({ num, title, text, icon, index }) {
  return (
    <motion.article
      className={`journey-shape-card shape-${index + 1}`}
      initial={{
        opacity: 0,
        y: 90,
        rotateX: 35,
        rotateY: -22,
        scale: 0.86,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
      }}
      whileHover={{
        y: -18,
        rotateX: 10,
        rotateY: -10,
        scale: 1.04,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        type: "spring",
        stiffness: 90,
      }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="shape-base" />
      <div className="shape-glow" />

      <div className="shape-glass">
        <span className="shape-num">{num}</span>
        <div className="shape-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </motion.article>
  );
}
export default function Landing() {
  return (
    <main className="landing-x">
      <div className="cinema-bg">
        <div className="grid-motion" />
        <div className="noise-layer" />
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="beam beam-a" />
        <div className="beam beam-b" />
      </div>

      <nav className="cinema-nav">
        <Link to="/" className="cinema-brand">
          <span>H</span>
          <strong>HackSphere</strong>
        </Link>

        <div className="cinema-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/leaderboard">Leaderboard</Link>
        </div>
      </nav>

      <section className="intro-scroll">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>HackSphere</span>
          <h1>Enter the Arena</h1>
          <p>Scroll to open the competition command center</p>
        </motion.div>
      </section>

      <section className="door-scene">
        <motion.div
          className="door door-left"
          initial={{ x: 0 }}
          whileInView={{ x: "-100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          viewport={{ once: true, amount: 0.55 }}
        />

        <motion.div
          className="door door-right"
          initial={{ x: 0 }}
          whileInView={{ x: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          viewport={{ once: true, amount: 0.55 }}
        />

        <motion.div
          className="door-copy"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span>Competition OS</span>
          <h1>HackSphere</h1>
          <p>Where teams, judges and ideas move in sync.</p>
        </motion.div>
      </section>

      <section className="hero-cinema">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <span className="system-chip">Hackathon Command Center</span>

          <h2>
            Build. Compete.
            <br />
            Judge. Win.
            <span> All in one arena.</span>
          </h2>

          <p>
            HackSphere brings competitions, teams, project submissions, judging
            and live rankings into one polished digital command center.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="x-btn primary">
              Enter Platform <FaArrowRight />
            </Link>
            <Link to="/leaderboard" className="x-btn ghost">
              View Leaderboard
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="three-stage"
          initial={{ opacity: 0, scale: 0.82, rotateY: -18 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="stage-label top">Live Competition Core</div>
          <HackSphereCore />
          <div className="stage-label bottom">Teams • Submissions • Rankings</div>
        </motion.div>
      </section>

      <section className="story-cinema">
        <motion.div
          className="big-text"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true }}
        >
          <span>Competition Pipeline</span>
          <h2>A complete journey from idea launch to winner reveal.</h2>
        </motion.div>

        <div className="step-3d-stage">
  {steps.map(([num, title, text, icon], index) => (
    <motion.article
      className="story-step step-3d-card"
      key={title}
      initial={{
        opacity: 0,
        y: 90,
        rotateX: 35,
        rotateY: index % 2 === 0 ? -18 : 18,
        scale: 0.88,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
      }}
      whileHover={{
        y: -14,
        rotateX: 8,
        rotateY: index % 2 === 0 ? -8 : 8,
        scale: 1.03,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        type: "spring",
        stiffness: 90,
      }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="step-num">{num}</span>

      <div className="step-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </motion.article>
  ))}
</div>

      </section>

      <section className="modules-cinema">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>Platform Modules</span>
          <h2>Designed for every role inside the competition arena.</h2>
        </motion.div>

        <div className="module-grid">
          {features.map(([title, text, icon], index) => (
            <motion.article
              className="module-card"
              key={title}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="module-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="dashboard-preview">
        <motion.div
          className="preview-panel"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true }}
        >
          <div className="preview-left">
            <FaLayerGroup />
            <span>Control Room</span>
            <h2>Track the full competition lifecycle from one powerful dashboard.</h2>
          </div>

          <div className="preview-stats">
            <div><span>Events</span><strong>08</strong></div>
            <div><span>Teams</span><strong>42</strong></div>
            <div><span>Projects</span><strong>128</strong></div>
            <div><span>Scores</span><strong>316</strong></div>
          </div>
        </motion.div>
      </section>

      <section className="final-cinema">
        <motion.div
          initial={{ opacity: 0, y: 55 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>Enter HackSphere</span>
          <h2>Turn every hackathon into a premium competition experience.</h2>
          <Link to="/login" className="x-btn primary">
            Launch Platform <FaArrowRight />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}