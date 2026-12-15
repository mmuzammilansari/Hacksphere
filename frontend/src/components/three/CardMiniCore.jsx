import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function MiniCore() {
  return (
    <Float speed={2.8} rotationIntensity={1.5} floatIntensity={1.2}>
      <mesh rotation={[0.6, 0.8, 0.4]}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#14b8a6"
          emissiveIntensity={0.85}
          metalness={0.6}
          roughness={0.2}
          wireframe
        />
      </mesh>

      <mesh rotation={[1.1, 0.2, 0.4]}>
        <torusGeometry args={[1.45, 0.015, 12, 90]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#34d399"
          emissiveIntensity={1}
        />
      </mesh>
    </Float>
  );
}

export default function CardMiniCore() {
  return (
    <div className="card-mini-core">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 3]} intensity={1.8} />
        <MiniCore />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={2}
        />
      </Canvas>
    </div>
  );
}