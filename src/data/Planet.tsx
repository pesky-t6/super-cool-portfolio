import { useState } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";

type PlanetProps = {
  planetName?: string;
  planetColor: string;
  coords: THREE.Vector3;
  selected: boolean;
  setSelected: (selected: boolean) => void;
  setCoords: (coords: THREE.Vector3) => void;
};

export default function Planet(
  { planetName, planetColor, setSelected, coords, setCoords }: PlanetProps,
  selected = true,
) {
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
        setSelected(true);
        setCoords(coords);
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
    </mesh>
  );
}
