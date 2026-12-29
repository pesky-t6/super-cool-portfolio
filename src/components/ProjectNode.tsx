import { Html } from "@react-three/drei";
import * as THREE from "three";

type ProjectNodeProps = {
  name: string;
  position: THREE.Vector3;
  selected: boolean;
  onClick: () => void;
};

export default function ProjectNode({
  name,
  position,
  selected,
  onClick,
}: ProjectNodeProps) {
  return (
    <Html position={position} center>
      <button
        className={`project-node${selected ? " selected" : ""}`}
        onClick={onClick}
      >
        <span className="node-icon" />
        <span className="node-label">{name}</span>
      </button>
    </Html>
  );
}
