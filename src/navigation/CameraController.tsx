import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cameraPosition } from "three/tsl";

type CameraControllerProps = {
  coords: THREE.Vector3;
};

export default function CameraController({ coords }: CameraControllerProps) {
  const { camera } = useThree();

  // const defaultPosition = new THREE.Vector3(0, 0, 6);
  // const selectedPosition = new THREE.Vector3(coords.x, coords.y, 3);

  useFrame(() => {
    const target = new THREE.Vector3(coords.x, coords.y, coords.z + 6);
    console.log("zooming onto: ", target);
    camera.lookAt(camera.position.lerp(target, 0.05));
  });

  return null;
}
