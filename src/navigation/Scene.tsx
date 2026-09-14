import { Canvas } from "@react-three/fiber";
import Planet from "../data/Planet";

export default function Scene() {
  return (
    <Canvas>
      <ambientLight intensity={1} />
      <pointLight position={[5, 5, 5]} />
      <Planet />
    </Canvas>
  );
}
