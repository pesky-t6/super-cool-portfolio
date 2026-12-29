import { useState } from "react";
import * as THREE from "three";
import { Html, useTexture } from "@react-three/drei";
import ProjectNode from "./ProjectNode";
import Atmosphere from "./Atmosphere";

type PlanetProps = {
  planetName: string;
  coords: THREE.Vector3;
  selected: boolean;
  currNode: nodeData | null;
  setCoords: (coords: THREE.Vector3) => void;
  setCurrPlanet: (currPlanet: string | null) => void;
  setCurrNode: (node: nodeData | null) => void;
  textureURL: string;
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

export default function Planet({
  planetName,
  selected,
  coords,
  setCoords,
  setCurrPlanet,
  setCurrNode,
  currNode,
  nodes,
  textureURL,
}: PlanetProps) {
  const [hovered, setHovered] = useState(false);
  const colorTexture = useTexture(
    textureURL + "/surface.png",
    (loadedTexture) => {
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
    },
  );
  const emissiveTexture = useTexture(
    textureURL + "/emissive.png",
    (loadedTexture) => {
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
    },
  );
  const normalTexture = useTexture(textureURL + "/normal.png");
  const roughnessTexture = useTexture(textureURL + "/roughness.png");
  const heightTexture = useTexture(textureURL + "/height.png");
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
      onClick={
        selected
          ? () => {
              setCoords(new THREE.Vector3(0, 0, 6));
              setCurrPlanet(null);
              setCurrNode(null);
            }
          : () => {
              setCoords(coords);
              setCurrPlanet(planetName);
            }
      }
    >
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        roughness={1.0}
        metalness={0.0}
        bumpScale={1}
        map={colorTexture}
        normalMap={normalTexture}
        emissiveMap={emissiveTexture}
        emissive="#38f41f"
        emissiveIntensity={5}
        roughnessMap={roughnessTexture}
        bumpMap={heightTexture}
        toneMapped={false}
      />
      <Atmosphere color="#38f41f" />
      {hovered && (
        <Html position={[0, 1.4, 0]} center>
          <div className="planet-label">{planetName || "Test Planet"}</div>
        </Html>
      )}
      {selected &&
        nodes.map((node) => (
          <ProjectNode
            key={node.name}
            name={node.name}
            position={node.position}
            selected={currNode?.name === node.name}
            onClick={
              currNode?.name === node.name
                ? () => setCurrNode(null)
                : () => setCurrNode(node)
            }
          />
        ))}
    </mesh>
  );
}
