import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import Countries from "./Countries";

const Globe = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={[1, 1.5]}
    >
      {/* LIGHTS */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 3, 5]} intensity={1.4} />
      <pointLight position={[-5, -3, -5]} intensity={0.6} />

      {/* MAIN EARTH */}
      <Sphere args={[1.5, 64, 64]}>
        <meshStandardMaterial
          color="#0f7a3a"
          metalness={0.4}
          roughness={0.25}
        />
      </Sphere>

      {/* SATELLITE DOT LAYER */}
      <Sphere args={[1.505, 64, 64]}>
        <meshStandardMaterial
          color="#22c55e"
          emissive="#22c55e"
          emissiveIntensity={0.35}
          transparent
          opacity={0.85}
          wireframe
        />
      </Sphere>

      {/* ATMOSPHERE GLOW */}
      <Sphere args={[1.6, 64, 64]}>
        <meshStandardMaterial
          color="#4ade80"
          transparent
          opacity={0.08}
        />
      </Sphere>

      {/* COUNTRY MARKERS */}
      <Countries />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.25}
        enableZoom={false}
      />
    </Canvas>
  );
};

export default Globe;
