import { useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import FloatingDock from './components/FloatingDock';
import ParticleBackground from './components/ParticleBackground';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Timeline from './sections/Timeline';
import About from './sections/About';
import Contact from './sections/Contact';
import Education from './sections/Education';
import { useRef } from 'react';

/* ─── Section Reveal Wrapper — signature transition effect ─── */
function SectionReveal({ children, id }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-12% 0px -12% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: 'blur(6px)', scale: 0.98 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }
          : {}
      }
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Konami Code Easter Egg ─── */
const KONAMI = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'KeyB','KeyA',
];

function useKonamiCode(callback) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const handler = (e) => {
      if (e.code === KONAMI[index]) {
        const next = index + 1;
        if (next === KONAMI.length) {
          callback();
          setIndex(0);
        } else {
          setIndex(next);
        }
      } else {
        setIndex(0);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [index, callback]);
}

function MatrixRain() {
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-canvas';
    canvas.style.cssText =
      'position:fixed;top:0;left:0;width:100%;height:100%;z-index:9999;pointer-events:none;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()ヲアイウエオカキクケコ';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(3,7,18,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00d4ff';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      canvas.remove();
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      canvas.remove();
    };
  }, []);

  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showMatrix, setShowMatrix] = useState(false);

  const triggerMatrix = useCallback(() => {
    setShowMatrix(true);
    setTimeout(() => setShowMatrix(false), 5500);
  }, []);

  useKonamiCode(triggerMatrix);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      {showMatrix && <MatrixRain />}

      <CustomCursor />
      <ScrollProgress />
      <ParticleBackground />

      <main className="relative z-10">
        <Hero />
        <SectionReveal><Skills /></SectionReveal>
        <SectionReveal><Education /></SectionReveal>
        <SectionReveal><Projects /></SectionReveal>
        <SectionReveal><Timeline /></SectionReveal>
        <SectionReveal><About /></SectionReveal>
        <SectionReveal><Contact /></SectionReveal>
      </main>

      {!loading && <FloatingDock />}
    </>
  );
}
