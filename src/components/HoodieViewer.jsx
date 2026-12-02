import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Hoodie() {
  const { scene } = useGLTF("/models/hoodie.glb");
  return <primitive object={scene} scale={2} />;
}

export default function HoodieViewer() {
  return (
    <Canvas camera={{ position: [0, 1, 4] }}>
      <ambientLight intensity={2} />
      <directionalLight position={[5, 5, 5]} />

      <Hoodie />

      <OrbitControls />
    </Canvas>
  );
}