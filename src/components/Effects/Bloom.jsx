import React from 'react';
import { EffectComposer, Bloom as BloomEffect } from '@react-three/postprocessing';

export default function Bloom() {
  return (
    <EffectComposer>
      <BloomEffect intensity={1.3} luminanceThreshold={0.2} luminanceSmoothing={0.1} />
    </EffectComposer>
  );
}
