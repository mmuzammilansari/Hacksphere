import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

function CoreSystem() {
  return (
    <Float speed={2.4} rotationIntensity={1.6} floatIntensity={1.6}>
      <mesh rotation={[0.6, 0.8, 0.2]}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#14b8a6"
          emissiveIntensity={0.9}
          metalness={0.8}
          roughness={0.18}
          wireframe
        />
      </mesh>

      <mesh rotation={[1.2, 0.1, 0.4]}>
        <torusGeometry args={[2.25, 0.025, 18, 160]} />
        <meshStandardMaterial color="#5eead4" emissive="#5eead4" emissiveIntensity={1.2} />
      </mesh>

      <mesh rotation={[0.4, 1.4, 0.8]}>
        <torusGeometry args={[2.85, 0.018, 18, 160]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.1} />
      </mesh>

      <mesh rotation={[1.5, 0.8, 1.1]}>
        <torusGeometry args={[3.35, 0.014, 18, 160]} />
        <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={0.9} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={1.8} />
      </mesh>
    </Float>
  );
}

export default function HeroHologram() {
  return (
    <div className="hero-hologram">
      <Canvas
  gl={{ alpha: true }}
  camera={{ position: [0, 0, 7], fov: 45 }}
>
        
        <ambientLight intensity={0.7} />
        <pointLight position={[4, 4, 5]} intensity={2.4} color="#22d3ee" />
        <pointLight position={[-4, -3, 4]} intensity={1.8} color="#34d399" />
        <Stars radius={80} depth={40} count={1200} factor={4} fade speed={1} />

        <CoreSystem />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.8} />
      </Canvas>
    </div>
  );
}