import * as THREE from "three";

type CloudProps = {
  cloudTexture: THREE.Texture<unknown, THREE.TextureEventMap>;
};

export default function Clouds({ cloudTexture }: CloudProps) {
  return (
    <mesh scale={1.015}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color="#dddddd"
        alphaMap={cloudTexture}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
