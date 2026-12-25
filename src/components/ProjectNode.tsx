import { Html } from "@react-three/drei";
import * as THREE from "three";

type ProjectNodeProps = {
  name: string;
  position: THREE.Vector3;
  onClick: () => void;
};

export default function ProjectNode({
  name,
  position,
  onClick,
}: ProjectNodeProps) {
  return (
    <Html position={position} center>
      <button className="project-node" onClick={onClick}>
        <span className="node-icon" />
        <span className="node-label">{name}</span>
      </button>
    </Html>
  );
}
