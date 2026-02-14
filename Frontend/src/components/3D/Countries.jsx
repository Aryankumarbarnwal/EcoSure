import { Html } from "@react-three/drei";

const countries = [
  { name: "India", position: [0.4, 0.3, 1.6] },
  { name: "USA", position: [-0.9, 0.4, 1.5] },
  { name: "EU", position: [0.1, 0.6, 1.55] },
  { name: "Japan", position: [0.9, 0.5, 1.5] },
];

const Countries = () => {
  return (
    <>
      {countries.map((c, i) => (
        <mesh key={i} position={c.position}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.8}
          />

          <Html distanceFactor={10}>
            <div className="px-2 py-1 text-xs bg-emerald-600 text-white rounded-md shadow-lg whitespace-nowrap">
              {c.name}
            </div>
          </Html>
        </mesh>
      ))}
    </>
  );
};

export default Countries;
