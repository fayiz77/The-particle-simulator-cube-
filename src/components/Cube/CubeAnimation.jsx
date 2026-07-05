import { clamp } from '../../utils/math';

export function animateParticle(particle, index, count, elapsedTime, pointer) {
  const size = Math.ceil(Math.pow(count, 1 / 3));
  const spacing = 2.5;
  const offset = (size * spacing) / 2;
  const z = Math.floor(index / (size * size));
  const y = Math.floor((index % (size * size)) / size);
  const x = index % size;

  const targetX = x * spacing - offset + pointer.x * 2;
  const targetY = y * spacing - offset + pointer.y * 2;
  const targetZ = z * spacing - offset + Math.sin(elapsedTime + index * 0.01) * 1.2;

  particle.target.set(targetX, targetY, targetZ);
  particle.position.lerp(particle.target, 0.08 + clamp(Math.abs(pointer.x) + Math.abs(pointer.y), 0, 0.04));
}
