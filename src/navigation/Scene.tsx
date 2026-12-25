import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Planet from "../data/Planet";
import * as THREE from "three";
import CameraController from "./CameraController";

export default function Scene() {
  const [currPlanet, setCurrPlanet] = useState<string | null>(null);
  const [coords, setCoords] = useState(new THREE.Vector3(0, 0, 6));

  return (
    <>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 3, 5]} intensity={2.5} />
        <Planet
          planetName="Software Projects"
          planetColor="#01f870"
          selected={currPlanet === "Software Projects"}
          coords={new THREE.Vector3(3, -2, -5)}
          setCoords={() => setCoords(new THREE.Vector3(3, -2, -5))}
          setCurrPlanet={() => setCurrPlanet("Software Projects")}
          projects={[
            {
              name: "SongRater",
              position: new THREE.Vector3(0, 0.6, 0.85),
            },
            {
              name: "Raycaster",
              position: new THREE.Vector3(-0.6, 0, 0.85),
            },
          ]}
        />
        <Planet
          planetName="Hobbies"
          planetColor="#127be3"
          selected={currPlanet === "Hobbies"}
          coords={new THREE.Vector3(-3, 2, 0)}
          setCoords={() => setCoords(new THREE.Vector3(-3, 2, 0))}
          setCurrPlanet={() => setCurrPlanet("Hobbies")}
          projects={[
            {
              name: "Guitar",
              position: new THREE.Vector3(0, 0.6, 0.85),
            },
          ]}
        />
        <Planet
          planetName="Who am I?"
          planetColor="#e31243"
          selected={currPlanet === "Who am I?"}
          coords={new THREE.Vector3(2, 4, -10)}
          setCoords={() => setCoords(new THREE.Vector3(2, 4, -10))}
          setCurrPlanet={() => setCurrPlanet("Who am I?")}
          projects={[
            {
              name: "A mutant",
              position: new THREE.Vector3(0, 0.6, 0.85),
            },
          ]}
        />
        <CameraController coords={coords} />
      </Canvas>

      {currPlanet != null && (
        <button
          className="back-button"
          onClick={() => {
            setCoords(new THREE.Vector3(0, 0, 6));
            setCurrPlanet(null);
          }}
        >
          Back
        </button>
      )}
    </>
  );
}
