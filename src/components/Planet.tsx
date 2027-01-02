import { useState, useRef } from "react";
import * as THREE from "three";
import { Html, useTexture } from "@react-three/drei";
import ProjectNode from "./ProjectNode";
import Atmosphere from "./Atmosphere";
import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import Clouds from "./Clouds";

type PlanetProps = {
  planetName: string;
  planetColor: string;
  coords: THREE.Vector3;
  selected: boolean;
  currNode: nodeData | null;
  setCoords: (coords: THREE.Vector3) => void;
  setCurrPlanet: (currPlanet: string | null) => void;
  setCurrNode: (node: nodeData | null) => void;
  textureURL: string;
  hasRings: boolean;
  hasClouds: boolean;
  hasAtmosphere: boolean;
  spinSpeed: number;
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

function FlatRing({ textureURL }: { textureURL: string }) {
  const innerRadius = 1.5;
  const outerRadius = 2.5;

  const ringTexture = useTexture(textureURL + "/rings.png", (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.RingGeometry(innerRadius, outerRadius, 128, 32);

    const positions = geo.attributes.position;
    const uv = geo.attributes.uv;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);

      const distance = Math.sqrt(x * x + y * y);

      const radialPosition =
        (distance - innerRadius) / (outerRadius - innerRadius);

      uv.setXY(i, radialPosition, 0.5);
    }

    uv.needsUpdate = true;

    return geo;
  }, []);

  return (
    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 3, 0, Math.PI / 8]}
      raycast={() => {}}
    >
      <meshStandardMaterial
        map={ringTexture}
        side={THREE.DoubleSide}
        transparent
        depthWrite={false}
        roughness={0.4}
        metalness={0}
      />
    </mesh>
  );
}

export default function Planet({
  planetName,
  planetColor,
  selected,
  coords,
  setCoords,
  setCurrPlanet,
  setCurrNode,
  currNode,
  textureURL,
  hasRings,
  hasClouds,
  hasAtmosphere,
  spinSpeed,
  nodes,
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
  const cloudTexture = useTexture(textureURL + "/cloud.png");
  const displacementTexture = useTexture(textureURL + "/displacement.png");

  const planetRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.1 * spinSpeed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.05 * spinSpeed;
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.08 * spinSpeed;
    }
  });

  return (
    <group position={coords} scale={hovered && !selected ? 1.08 : 1}>
      <mesh
        ref={planetRef}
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
          emissive={planetColor}
          emissiveIntensity={5}
          roughnessMap={roughnessTexture}
          bumpMap={heightTexture}
          toneMapped={false}
          displacementMap={displacementTexture}
          displacementScale={0.1}
        />
        {hasAtmosphere && <Atmosphere color={planetColor} />}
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
      <mesh ref={cloudRef}>
        {hasClouds && <Clouds cloudTexture={cloudTexture} />}
      </mesh>
      <mesh ref={ringRef}>
        {hasRings && <FlatRing textureURL={textureURL} />}
      </mesh>
    </group>
  );
}
