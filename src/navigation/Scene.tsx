import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Planet from "../data/Planet";
import CameraController from "./CameraController";

export default function Scene() {
  const [selected, setSelected] = useState(false);
  return (
    <>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 3, 5]} intensity={2.5} />
        <Planet selected={selected} onSelect={() => setSelected(true)} />
        <CameraController selected={selected} />
      </Canvas>

      {selected && (
        <button className="back-button" onClick={() => setSelected(false)}>
          Back
        </button>
      )}
    </>
  );
}
