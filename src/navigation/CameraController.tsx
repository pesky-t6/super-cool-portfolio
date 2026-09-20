import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cameraPosition } from "three/tsl";

type CameraControllerProps = {
  selected: boolean;
};

export default function CameraController({ selected }: CameraControllerProps) {
  const { camera } = useThree();

  const defaultPosition = new THREE.Vector3(0, 0, 6);
  const selectedPosition = new THREE.Vector3(0, 0, 3);

  useFrame(() => {
    const target = selected ? selectedPosition : defaultPosition;

    camera.position.lerp(target, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
