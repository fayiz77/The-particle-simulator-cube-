import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Camera from './Camera';
import Lighting from './Lighting';
import Environment from './Environment';
import Bloom from '../Effects/Bloom';

export default function Scene({ children }) {
  return (
    <Canvas camera={{ position: [0, 0, 90], fov: 55 }}>
      <color attach="background" args={['#03040b']} />
      <fog attach="fog" args={['#03040b', 20, 140]} />
      <Camera />
      <Lighting />
      <Environment />
      {children}
      <OrbitControls enableDamping dampingFactor={0.04} autoRotate autoRotateSpeed={0.4} />
      <Bloom />
    </Canvas>
  );
}
