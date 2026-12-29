import * as THREE from "three";

type AtmosphereProps = {
  color: string;
};

export default function Atmosphere({ color }: AtmosphereProps) {
  return (
    <mesh scale={1.06} raycast={() => {}}>
      <sphereGeometry args={[1, 64, 64]} />

      <shaderMaterial
        transparent={true}
        depthWrite={false}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        uniforms={{
          glowColor: {
            value: new THREE.Color(color),
          },
        }}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vPosition;

          void main() {
            vNormal = normalize(normalMatrix * normal);

            vec4 mvPosition =
              modelViewMatrix * vec4(position, 1);

            vPosition = mvPosition.xyz;

            gl_Position =
              projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform vec3 glowColor;

          varying vec3 vNormal;
          varying vec3 vPosition;

          void main() {
            vec3 viewDirection = normalize(-vPosition);

            float intensity = pow(
              1.0 - abs(dot(
                normalize(vNormal),
                viewDirection
              )),
              3.0
            ) * 0.1;

            gl_FragColor = vec4(
              glowColor,
              intensity
            );
          }
        `}
      />
    </mesh>
  );
}
