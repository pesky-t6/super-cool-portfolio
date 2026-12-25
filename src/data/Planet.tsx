import { useState } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import ProjectNode from "../components/ProjectNode";

type PlanetProps = {
  planetName: string;
  planetColor: string;
  coords: THREE.Vector3;
  selected: boolean;
  setCoords: (coords: THREE.Vector3) => void;
  setCurrPlanet: (currPlanet: string) => void;
  projects: ProjectData[];
};

type ProjectData = {
  name: string;
  position: THREE.Vector3;
};

export default function Planet({
  planetName,
  planetColor,
  selected,
  coords,
  setCoords,
  setCurrPlanet,
  projects,
}: PlanetProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <mesh
      position={coords}
      scale={hovered && !selected ? 1.08 : 1}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
      onClick={() => {
        setCoords(coords);
        setCurrPlanet(planetName);
      }}
    >
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color={planetColor}
        roughness={0.65}
        metalness={0.1}
      />
      {hovered && (
        <Html position={[0, 1.4, 0]} center>
          <div className="planet-label">{planetName || "Test Planet"}</div>
        </Html>
      )}
      <ul>
        {projects.map((project) => (
          <ProjectNode
            name={project.name}
            position={project.position}
            onClick={() => console.log(project.name)}
          />
        ))}
      </ul>
    </mesh>
  );
}
