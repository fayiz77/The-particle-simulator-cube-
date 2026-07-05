import { useMemo } from 'react';
import * as THREE from 'three';

export function useParticles(count = 2000) {
  return useMemo(() => {
    const particles = [];
    for (let i = 0; i < count; i += 1) {
      particles.push({
        position: new THREE.Vector3((Math.random() - 0.5) * 80, (Math.random() - 0.5) * 80, (Math.random() - 0.5) * 80),
        target: new THREE.Vector3(),
      });
    }
    return particles;
  }, [count]);
}
