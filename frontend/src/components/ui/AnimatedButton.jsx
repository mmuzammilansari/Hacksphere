import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./AnimatedButton.css";

export default function AnimatedButton({ children, to, variant = "primary" }) {
  return (
    <motion.div whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }}>
      <Link className={`animated-btn ${variant}`} to={to}>
        {children}
      </Link>
    </motion.div>
  );
}