import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Planet from "../components/Planet";
import * as THREE from "three";
import CameraController from "./CameraController";
import NodePanel from "../components/NodePanel";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Stars } from "@react-three/drei";

type PlanetData = {
  name: string;
  color: string;
  position: THREE.Vector3;
  textureURL: string;
  hasRings: boolean;
  hasClouds: boolean;
  hasAtmosphere: boolean;
  spinSpeed: number;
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
      color: "#38f41f",
      position: new THREE.Vector3(3, -2, -5),
      textureURL: "/textures/software",
      hasRings: false,
      hasClouds: false,
      hasAtmosphere: true,
      spinSpeed: 1,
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
      color: "#f41fa2",
      position: new THREE.Vector3(-3, 2, 0),
      textureURL: "/textures/hobbies",
      hasRings: false,
      hasClouds: false,
      hasAtmosphere: true,
      spinSpeed: 1.4,
      nodes: [
        {
          name: "Guitar",
          position: new THREE.Vector3(0, 0.6, 0.85),
        },
      ],
    },
    {
      name: "Who Am I",
      color: "#1f9ff4",
      position: new THREE.Vector3(2, 4, -10),
      textureURL: "/textures/me",
      hasRings: true,
      hasClouds: true,
      hasAtmosphere: true,
      spinSpeed: 0.8,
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
        <directionalLight position={[10, 8, 5]} intensity={3} color="#fff1d6" />

        {/* Subtle fill light */}
        <directionalLight
          position={[-5, -3, 4]}
          intensity={0.25}
          color="#a4b8ff"
        />

        {/* Rim light */}
        <directionalLight
          position={[-4, 3, -8]}
          intensity={1.2}
          color="#729fff"
        />
        <color attach="background" args={["#02040a"]} />
        <fog attach="fog" args={["#02040a", 15, 30]} />
        <Stars
          radius={100}
          depth={50}
          count={6000}
          factor={3}
          saturation={0}
          fade
          speed={0.4}
        />
        <EffectComposer>
          <Bloom
            intensity={1.2}
            luminanceThreshold={1}
            luminanceSmoothing={0.2}
            mipmapBlur
          />
        </EffectComposer>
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
            currNode={currNode}
            textureURL={planet.textureURL}
            hasRings={planet.hasRings}
            hasClouds={planet.hasClouds}
            hasAtmosphere={planet.hasAtmosphere}
            spinSpeed={planet.spinSpeed}
            nodes={planet.nodes}
          />
        ))}
        <CameraController
          coords={coords}
          selectedPlanet={currPlanet !== null}
          panelOpen={currNode !== null}
        />
      </Canvas>

      {currNode && (
        <NodePanel node={currNode} onClose={() => setCurrNode(null)} />
      )}

      {/* this shit only uncomment if needed */}
      {/* {currPlanet != null && (
        <button
          className="back-button"
          onClick={() => {
            setCoords(new THREE.Vector3(0, 0, 6));
            setCurrPlanet(null);
            setCurrNode(null);
          }}
        >
          Back
        </button>
      )} */}
    </>
  );
}
