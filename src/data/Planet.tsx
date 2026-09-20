import { useState } from "react";
import { Html } from "@react-three/drei";

type PlanetProps = {
  selected: boolean;
  onSelect: () => void;
};

export default function Planet({ onSelect }: PlanetProps, selected = true) {
  const [hovered, setHovered] = useState(false);
  return (
    <mesh
      scale={hovered && !selected ? 1.08 : 1}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
      onClick={onSelect}
    >
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color="#01f870" roughness={0.65} metalness={0.1} />
      {hovered && (
        <Html position={[0, 1.4, 0]} center>
          <div className="planet-label">Test Planet</div>
        </Html>
      )}
    </mesh>
  );
}

// export const planets = [
//   {
//     id: "1",
//     name: "Test",
//     position: [0, 0, 0],
//   },
// ];
