import { useEffect, useState } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const move = (e) => {
      const point = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now(),
      };

      setPos({ x: e.clientX, y: e.clientY });
      setTrail((prev) => [...prev.slice(-8), point]);
    };

    const addHover = () => setHovering(true);
    const removeHover = () => setHovering(false);

    window.addEventListener("mousemove", move);

    const hoverTargets = document.querySelectorAll(
      "a, button, input, textarea, select, .animated-btn, .feature-card, .glass-card"
    );

    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, []);

  return (
    <>
      {trail.map((item, index) => (
        <span
          key={item.id + index}
          className="cursor-trail"
          style={{
            left: `${item.x}px`,
            top: `${item.y}px`,
            opacity: index / trail.length,
          }}
        />
      ))}

      <div
        className={`cursor-dot ${hovering ? "cursor-hover" : ""}`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />

      <div
        className={`cursor-ring ${hovering ? "cursor-ring-hover" : ""}`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
    </>
  );
}