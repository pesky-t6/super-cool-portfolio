import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Planet from "../components/Planet";
import * as THREE from "three";
import CameraController from "./CameraController";
import NodePanel from "../components/NodePanel";

type PlanetData = {
  name: string;
  color: string;
  position: THREE.Vector3;
  nodes: nodeData[];
};

type nodeData = {
  name: string;
  position: THREE.Vector3;
  description?: string;
  technologies?: string[];
  githubUrl?: string;
  imageUrl?: string;
};

export default function Scene() {
  const [currPlanet, setCurrPlanet] = useState<string | null>(null);
  const [currNode, setCurrNode] = useState<nodeData | null>(null);
  const [coords, setCoords] = useState(new THREE.Vector3(0, 0, 6));

  const planets: PlanetData[] = [
    {
      name: "Software Projects",
      color: "#01f870",
      position: new THREE.Vector3(3, -2, -5),
      nodes: [
        {
          name: "SongRater",
          position: new THREE.Vector3(0, 0.6, 0.85),
        },
        {
          name: "Raycaster",
          position: new THREE.Vector3(-0.6, 0, 0.85),
        },
      ],
    },
    {
      name: "Hobbies",
      color: "#127be3",
      position: new THREE.Vector3(-3, 2, 0),
      nodes: [
        {
          name: "Guitar",
          position: new THREE.Vector3(0, 0.6, 0.85),
        },
      ],
    },
    {
      name: "Who am I",
      color: "#e31243",
      position: new THREE.Vector3(2, 4, -10),
      nodes: [
        {
          name: "A mutant",
          position: new THREE.Vector3(0, 0.6, 0.85),
        },
      ],
    },
  ];

  return (
    <>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 3, 5]} intensity={2.5} />
        {planets.map((planet) => (
          <Planet
            key={planet.name}
            planetName={planet.name}
            planetColor={planet.color}
            coords={planet.position}
            selected={currPlanet === planet.name}
            setCoords={setCoords}
            setCurrPlanet={setCurrPlanet}
            setCurrNode={setCurrNode}
            nodes={planet.nodes}
          />
        ))}
        <CameraController coords={coords} />
      </Canvas>

      {currNode && (
        <NodePanel node={currNode} onClose={() => setCurrNode(null)} />
      )}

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
