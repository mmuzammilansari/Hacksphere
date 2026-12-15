import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Text, RoundedBox, Line } from "@react-three/drei";

function HoloPanel({ position, rotation, title, value, icon = "●" }) {
  return (
    <Float speed={2.2} floatIntensity={2.35} rotationIntensity={0.12}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[2.45, 1.25, 0.035]} radius={0.05}>
          <meshStandardMaterial
            color="#020617"
            emissive="#06b6d4"
            emissiveIntensity={0.08}
            transparent
            opacity={0.22}
            roughness={0.2}
            metalness={0.1}
          />
        </RoundedBox>

        <lineSegments position={[0, 0, 0.04]}>
          <edgesGeometry args={[new THREE.BoxGeometry(1.45, 1.25, 1.035)]} />
          <lineBasicMaterial color="#22d3ee" transparent opacity={0.85} />
        </lineSegments>

        <Text position={[0.70, 0.30, 0.08]} fontSize={0.14} color="#5eead4">
          {title}
        </Text>

        <Text position={[0.70, -0.20, 0.08]} fontSize={0.42} color="#e5faff">
          {value}
        </Text>

        {/* <Text position={[-1.0, -0.24, 0.08]} fontSize={0.22} color="#5eead4">
          {icon}
          
        </Text> */}
      </group>
    </Float>
  );
}

function CoreSphere() {
  const nodes = [
    [-0.7, 0.55, 0],
    [0.65, 0.5, 0],
    [0.75, -0.45, 0],
    [-0.6, -0.55, 0],
    [0, 0.85, 0],
    [0, -0.85, 0],
    [-0.95, 0, 0],
    [0.95, 0, 0],
  ];

  return (
    <Float speed={2.2} floatIntensity={2.5} rotationIntensity={2.35}>
      <group>
        <mesh>
          <icosahedronGeometry args={[0.95, 2]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.75}
            wireframe
            transparent
            opacity={0.9}
          />
        </mesh>

        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial
              color="#5eead4"
              emissive="#5eead4"
              emissiveIntensity={1.8}
            />
          </mesh>
        ))}

        <mesh rotation={[1.25, 0.2, 0.1]}>
          <torusGeometry args={[1.45, 0.01, 12, 160]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1} />
        </mesh>

        <mesh rotation={[0.1, 1.25, 0.6]}>
          <torusGeometry args={[1.95, 0.008, 12, 160]} />
          <meshStandardMaterial color="#5eead4" emissive="#5eead4" emissiveIntensity={0.8} />
        </mesh>

        <Text position={[0, -1.45, 0.05]} fontSize={0.16} color="#5eead4">
          HACKSPHERE CORE
        </Text>
      </group>
    </Float>
  );
}

function ConnectorLines() {
  return (
    <>
      <Line
        points={[[-1.15, 0.55, 0], [-2.2, 1.1, 0]]}
        color="#22d3ee"
        lineWidth={1}
        transparent
        opacity={0.75}
      />
      <Line
        points={[[1.15, 0.55, 0], [2.2, 1.0, 0]]}
        color="#22d3ee"
        lineWidth={1}
        transparent
        opacity={0.75}
      />
      <Line
        points={[[-1.15, -0.55, 0], [-2.05, -1.22, 0]]}
        color="#5eead4"
        lineWidth={1}
        transparent
        opacity={0.75}
      />
      <Line
        points={[[1.15, -0.55, 0], [2.05, -1.15, 0]]}
        color="#5eead4"
        lineWidth={1}
        transparent
        opacity={0.75}
      />
    </>
  );
}

export default function HackSphereCore() {
  return (
    <div className="three-core">
      <Canvas gl={{ alpha: true }} camera={{ position: [0, 0, 6.6], fov: 42 }}>
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 4, 5]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[-4, -3, 4]} intensity={1.5} color="#34d399" />

        <ConnectorLines />
        <CoreSphere />

        <HoloPanel
          position={[-2.45, 1.3, 0]}
          rotation={[0.06, 0.35, 0]}
          title="ACTIVE TEAMS"
          value="42"
          icon="●●●"
        />

        <HoloPanel
          position={[2.45, 1.15, 0]}
          rotation={[0.06, -0.35, 0]}
          title="SUBMISSIONS"
          value="128"
          icon="▣"
        />

        <HoloPanel
          position={[-2.35, -1.35, 0]}
          rotation={[-0.06, 0.32, 0]}
          title="JUDGES"
          value="12"
          icon="◉"
        />

        <HoloPanel
          position={[2.35, -1.25, 0]}
          rotation={[-0.06, -0.32, 0]}
          title="SCORES"
          value="316"
          icon="▥"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.45}
        />
      </Canvas>
    </div>
  );
}