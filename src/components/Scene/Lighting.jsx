import React from 'react';

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[20, 20, 20]} intensity={1.4} color="#4cc9f0" />
      <pointLight position={[-20, -20, -20]} intensity={0.8} color="#7b61ff" />
    </>
  );
}
