import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

type CameraControllerProps = {
  coords: THREE.Vector3;
  selectedPlanet: boolean;
  panelOpen: boolean;
};

export default function CameraController({
  coords,
  selectedPlanet,
  panelOpen,
}: CameraControllerProps) {
  const { camera } = useThree();

  const destination = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());
  const curr = useRef(new THREE.Vector3());

  const offset = panelOpen ? 1.2 : 0;

  // const defaultPosition = new THREE.Vector3(0, 0, 6);
  // const selectedPosition = new THREE.Vector3(coords.x, coords.y, 3);

  useFrame((_, delta) => {
    if (selectedPlanet) {
      destination.current.set(coords.x, coords.y, coords.z + 4);
      destination.current.x += offset;
      target.current.copy(coords);
      target.current.x += offset;
    } else {
      destination.current.set(0, 0, 8);
      target.current.set(0, 0, 0);
    }

    const smoothing = 1 - Math.exp(-3 * delta);

    camera.position.lerp(destination.current, smoothing);

    curr.current.lerp(target.current, smoothing);

    camera.lookAt(curr.current);
  });

  return null;
}
