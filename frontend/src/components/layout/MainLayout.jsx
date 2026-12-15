import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import AnimatedBackground from "../effects/AnimatedBackground";
import "./MainLayout.css";

export default function MainLayout({ children, title, subtitle }) {
  return (
    <div className="main-layout">
      <AnimatedBackground />
      <Sidebar />
      <Topbar title={title} subtitle={subtitle} />

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}