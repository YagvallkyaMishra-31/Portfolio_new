import { useCallback } from 'react';
import Particles from '@tsparticles/react';

export default function ParticleBackground() {
  const particlesInit = useCallback(async (engine) => {
    const { loadSlim } = await import('tsparticles-slim');
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="fixed inset-0 z-0"
      options={{
        fullScreen: false,
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'grab' },
            resize: true,
          },
          modes: {
            grab: {
              distance: 150,
              links: { opacity: 0.4 },
            },
          },
        },
        particles: {
          color: { value: ['#00d4ff', '#a855f7', '#22d3ee'] },
          links: {
            color: '#00d4ff',
            distance: 150,
            enable: true,
            opacity: 0.12,
            width: 1,
          },
          move: {
            enable: true,
            speed: 0.8,
            direction: 'none',
            random: true,
            straight: false,
            outModes: { default: 'bounce' },
          },
          number: {
            density: { enable: true, area: 1000 },
            value: 60,
          },
          opacity: { value: { min: 0.1, max: 0.4 } },
          shape: { type: 'circle' },
          size: { value: { min: 1, max: 3 } },
        },
        detectRetina: true,
      }}
    />
  );
}
