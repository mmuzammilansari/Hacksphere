import "./AnimatedBackground.css";

export default function AnimatedBackground() {
  return (
    <div className="animated-bg">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="orb orb-three" />

      <div className="network-layer">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className={`network-node node-${i + 1}`} />
        ))}

        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`network-line line-${i + 1}`} />
        ))}
      </div>

      <div className="grid-overlay" />
    </div>
  );
}