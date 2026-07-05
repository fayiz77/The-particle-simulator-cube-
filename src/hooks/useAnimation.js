import { useEffect, useState } from 'react';

export function useAnimation() {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();

    const loop = (now) => {
      const delta = (now - last) / 1000;
      last = now;
      setElapsedTime((value) => value + delta);
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  return { elapsedTime };
}
