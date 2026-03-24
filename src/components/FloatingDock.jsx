import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiHome,
  HiSparkles,
  HiAcademicCap,
  HiRocketLaunch,
  HiClock,
  HiUser,
  HiEnvelope,
  HiSun,
  HiMoon,
  HiArrowDownTray,
} from 'react-icons/hi2';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { id: 'hero', icon: HiHome, label: 'Home' },
  { id: 'skills', icon: HiSparkles, label: 'Skills' },
  { id: 'education', icon: HiAcademicCap, label: 'Education' },
  { id: 'projects', icon: HiRocketLaunch, label: 'Projects' },
  { id: 'timeline', icon: HiClock, label: 'Timeline' },
  { id: 'about', icon: HiUser, label: 'About' },
  { id: 'contact', icon: HiEnvelope, label: 'Contact' },
];

export default function FloatingDock() {
  const [hovered, setHovered] = useState(null);
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, toggleTheme } = useTheme();

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observers = [];
    navItems.forEach(item => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(item.id);
        },
        { threshold: 0.15, rootMargin: '-5% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-2xl px-2 py-1.5 flex items-center gap-0.5"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 3.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isHovered = hovered === item.id;
        const isActive = activeSection === item.id;
        return (
          <motion.button
            key={item.id}
            className="relative flex items-center justify-center w-11 h-11 rounded-xl"
            style={{
              color: isActive
                ? 'var(--neon-blue)'
                : isHovered
                  ? 'var(--text-primary)'
                  : 'var(--text-secondary)',
            }}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => scrollTo(item.id)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            <Icon className="w-5 h-5 relative z-10" />

            {/* Active indicator dot */}
            {isActive && (
              <motion.div
                className="absolute -bottom-0.5 w-1 h-1 rounded-full"
                style={{ background: 'var(--neon-blue)', boxShadow: '0 0 6px var(--neon-blue)' }}
                layoutId="dock-active-dot"
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            )}

            {/* Hover background */}
            {isHovered && (
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{ background: 'rgba(0, 212, 255, 0.08)' }}
                layoutId="dock-hover-bg"
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            )}

            {/* Tooltip */}
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  className="absolute -top-10 text-[11px] font-medium px-2.5 py-1 rounded-lg glass whitespace-nowrap"
                  style={{ color: 'var(--text-primary)' }}
                  initial={{ opacity: 0, y: 4, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}

      {/* Divider */}
      <div
        className="w-[1px] h-5 mx-1 rounded-full"
        style={{ background: 'var(--glass-border)' }}
      />

      {/* Download CV */}
      <motion.a
        href="/assets/YASH_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        download
        className="relative flex items-center justify-center w-11 h-11 rounded-xl"
        style={{ color: 'var(--text-secondary)' }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        onMouseEnter={() => setHovered('cv')}
        onMouseLeave={() => setHovered(null)}
      >
        <HiArrowDownTray className="w-5 h-5 relative z-10" />

        {hovered === 'cv' && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{ background: 'rgba(0, 212, 255, 0.08)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}

        <AnimatePresence>
          {hovered === 'cv' && (
            <motion.span
              className="absolute -top-10 text-[11px] font-medium px-2.5 py-1 rounded-lg glass whitespace-nowrap"
              style={{ color: 'var(--text-primary)' }}
              initial={{ opacity: 0, y: 4, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.9 }}
              transition={{ duration: 0.15 }}
            >
              Download CV
            </motion.span>
          )}
        </AnimatePresence>
      </motion.a>

      {/* Theme toggle */}
      <motion.button
        className="relative flex items-center justify-center w-11 h-11 rounded-xl"
        style={{ color: 'var(--text-secondary)' }}
        onClick={toggleTheme}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        onMouseEnter={() => setHovered('theme')}
        onMouseLeave={() => setHovered(null)}
      >
        <AnimatePresence mode="wait">
          {theme === 'dark' ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HiSun className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HiMoon className="w-5 h-5" />
            </motion.div>
          )}
        </AnimatePresence>

        {hovered === 'theme' && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{ background: 'rgba(168, 85, 247, 0.08)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}

        <AnimatePresence>
          {hovered === 'theme' && (
            <motion.span
              className="absolute -top-10 text-[11px] font-medium px-2.5 py-1 rounded-lg glass whitespace-nowrap"
              style={{ color: 'var(--text-primary)' }}
              initial={{ opacity: 0, y: 4, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.9 }}
              transition={{ duration: 0.15 }}
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.nav>
  );
}
