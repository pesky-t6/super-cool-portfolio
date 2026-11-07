import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Planet from "../data/Planet";
import * as THREE from "three";
import CameraController from "./CameraController";

export default function Scene() {
  const [selected, setSelected] = useState(false);
  const [coords, setCoords] = useState(new THREE.Vector3(0, 0, 6));

  return (
    <>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 3, 5]} intensity={2.5} />
        <Planet
          planetName="Software Projects"
          planetColor="#01f870"
          selected={selected}
          setSelected={() => setSelected(true)}
          coords={new THREE.Vector3(3, -2, -5)}
          setCoords={() => setCoords(new THREE.Vector3(3, -2, -5))}
        />
        <Planet
          planetName="Hobbies"
          planetColor="#127be3"
          selected={selected}
          setSelected={() => setSelected(true)}
          coords={new THREE.Vector3(-3, 2, 0)}
          setCoords={() => setCoords(new THREE.Vector3(-3, 2, 0))}
        />
        <Planet
          planetName="Who am I?"
          planetColor="#e31243"
          selected={selected}
          setSelected={() => setSelected(true)}
          coords={new THREE.Vector3(2, 4, -10)}
          setCoords={() => setCoords(new THREE.Vector3(2, 4, -10))}
        />
        <CameraController coords={coords} />
      </Canvas>

      {selected && (
        <button
          className="back-button"
          onClick={() => {
            setSelected(false);
            setCoords(new THREE.Vector3(0, 0, 6));
          }}
        >
          Back
        </button>
      )}
    </>
  );
}
