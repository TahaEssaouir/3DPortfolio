import { Canvas } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";

const FloatingOrb = () => {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <Sphere args={[1.5, 64, 64]}>
        <meshStandardMaterial
          color="#4f46e5"
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const HeroCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 3, 3]} intensity={1} />
      <FloatingOrb />
    </Canvas>
  );
};

export default HeroCanvas;
