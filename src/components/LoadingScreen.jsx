import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0: init, 1: name, 2: tagline, 3: exit

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1800),
      setTimeout(() => setPhase(3), 3200),
      setTimeout(() => onComplete(), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: 'var(--bg-primary)' }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Animated background orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)',
                top: '20%',
                left: '10%',
              }}
              animate={{ scale: [1, 1.3, 1], x: [0, 50, 0], y: [0, -30, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-[400px] h-[400px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)',
                bottom: '20%',
                right: '10%',
              }}
              animate={{ scale: [1.2, 1, 1.2], x: [0, -40, 0], y: [0, 40, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="relative text-center">
            {/* Name */}
            <motion.h1
              className="font-heading text-5xl md:text-7xl font-bold mb-4"
              initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
              animate={
                phase >= 1
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : {}
              }
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="neon-text">Yagvallkya</span>{' '}
              <span style={{ color: 'var(--text-primary)' }}>Mishra</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="text-lg md:text-xl font-light tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={
                phase >= 2
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              Building the future with code & AI
            </motion.p>

            {/* Line accent */}
            <motion.div
              className="mx-auto mt-6 h-[2px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent, var(--neon-blue), var(--neon-purple), transparent)',
              }}
              initial={{ width: 0 }}
              animate={phase >= 1 ? { width: 200 } : {}}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
