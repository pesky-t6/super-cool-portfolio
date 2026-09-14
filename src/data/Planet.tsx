export default function Planet() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#01f870" />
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
