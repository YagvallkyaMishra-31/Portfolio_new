import { useEffect, useState, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const cursorX = useSpring(0, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 28 });
  // Trail points with softer springs for trailing effect
  const trail1X = useSpring(0, { stiffness: 200, damping: 30 });
  const trail1Y = useSpring(0, { stiffness: 200, damping: 30 });
  const trail2X = useSpring(0, { stiffness: 100, damping: 35 });
  const trail2Y = useSpring(0, { stiffness: 100, damping: 35 });

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window;
    if (isTouchDevice) return;

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trail1X.set(e.clientX);
      trail1Y.set(e.clientY);
      trail2X.set(e.clientX);
      trail2Y.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, [cursorX, cursorY, trail1X, trail1Y, trail2X, trail2Y, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Trail 2 — largest, slowest, faintest */}
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[59]"
        style={{
          x: trail2X,
          y: trail2Y,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)',
        }}
      />
      {/* Trail 1 — medium */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[59]"
        style={{
          x: trail1X,
          y: trail1Y,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
        }}
      />
      {/* Main cursor glow */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[60]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)',
          boxShadow: '0 0 20px rgba(0,212,255,0.1)',
        }}
      />
    </>
  );
}
