import { useState, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

/* ─── Skill Data ─── */
const clusters = [
  {
    name: 'Languages',
    color: '#00d4ff',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'C++', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'JavaScript', level: 85 },
      { name: 'SQL', level: 78 },
    ],
  },
  {
    name: 'Frameworks',
    color: '#a855f7',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 80 },
    ],
  },
  {
    name: 'AI / ML',
    color: '#22d3ee',
    skills: [
      { name: 'Pandas', level: 85 },
      { name: 'NumPy', level: 83 },
      { name: 'Scikit-Learn', level: 75 },
    ],
  },
  {
    name: 'Tools',
    color: '#ec4899',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'MongoDB', level: 80 },
      { name: 'Linux', level: 76 },
    ],
  },
];

/* ─── Single Skill Node ─── */
function SkillNode({ skill, color, index, isClusterHovered }) {
  const [hovered, setHovered] = useState(false);
  const size = 80;
  const ringR = (size + 10) / 2 - 2;
  const circumference = 2 * Math.PI * ringR;
  const arcLength = (skill.level / 100) * circumference;

  return (
    <motion.div
      className="relative flex flex-col items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.5, type: 'spring', stiffness: 200 }}
    >
      <motion.div
        className="relative flex items-center justify-center rounded-full cursor-default"
        style={{
          width: size,
          height: size,
          background: hovered ? `${color}12` : `${color}08`,
          border: `1.5px solid ${hovered ? `${color}` : `${color}35`}`,
          boxShadow: hovered
            ? `0 0 25px ${color}25, 0 0 50px ${color}08, inset 0 0 20px ${color}08`
            : `0 0 0 transparent`,
          transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        animate={{ scale: hovered ? 1.1 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <span
          className="text-sm font-semibold text-center leading-tight select-none"
          style={{
            color: hovered ? '#ffffff' : color,
            transition: 'color 0.3s',
          }}
        >
          {skill.name}
        </span>

        {/* Proficiency arc ring */}
        <svg
          className="absolute inset-[-6px]"
          width={size + 12}
          height={size + 12}
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Background ring */}
          <circle
            cx={(size + 12) / 2}
            cy={(size + 12) / 2}
            r={ringR}
            fill="none"
            stroke={`${color}12`}
            strokeWidth="2.5"
          />
          {/* Proficiency arc */}
          <circle
            cx={(size + 12) / 2}
            cy={(size + 12) / 2}
            r={ringR}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${circumference}`}
            style={{
              opacity: hovered ? 0.9 : 0.4,
              transition: 'opacity 0.35s',
            }}
          />
        </svg>
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute -top-14 z-30 glass-strong rounded-xl px-4 py-2 whitespace-nowrap pointer-events-none"
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-sm font-bold" style={{ color }}>{skill.name}</span>
            <span className="text-xs ml-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
              {skill.level}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Cluster Component ─── */
function SkillCluster({ cluster, index, activeCluster, setActiveCluster }) {
  const isHovered = activeCluster === cluster.name;
  const isDimmed = activeCluster !== null && !isHovered;

  return (
    <motion.div
      className="relative flex flex-col items-center px-6 py-8 md:px-10 md:py-10 rounded-3xl"
      style={{
        background: isHovered ? `${cluster.color}05` : 'transparent',
        border: `1px solid ${isHovered ? `${cluster.color}18` : 'transparent'}`,
        transition: 'background 0.4s, border-color 0.4s',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      animate={{
        opacity: isDimmed ? 0.3 : 1,
        scale: isHovered ? 1.04 : isDimmed ? 0.96 : 1,
        filter: isDimmed ? 'blur(2px)' : 'blur(0px)',
      }}
      onMouseEnter={() => setActiveCluster(cluster.name)}
      onMouseLeave={() => setActiveCluster(null)}
    >
      {/* Cluster label */}
      <div className="flex items-center gap-2.5 mb-8">
        <div
          className="w-2.5 h-2.5 rounded-full"
          style={{
            background: cluster.color,
            boxShadow: `0 0 8px ${cluster.color}60`,
          }}
        />
        <span
          className="text-sm font-bold tracking-[0.2em] uppercase"
          style={{ color: cluster.color }}
        >
          {cluster.name}
        </span>
      </div>

      {/* Skill nodes */}
      <div className="flex flex-wrap items-center justify-center gap-5">
        {cluster.skills.map((skill, i) => (
          <SkillNode
            key={skill.name}
            skill={skill}
            color={cluster.color}
            index={i}
            isClusterHovered={isHovered}
          />
        ))}
      </div>

      {/* Subtle pulse ring on active */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ border: `1px solid ${cluster.color}10` }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: [0, 0.5, 0], scale: [0.98, 1.02, 1.04] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Main Skills Section ─── */
export default function Skills() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCluster, setActiveCluster] = useState(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });

  // Spotlight cursor effect
  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, visible: true });
  }, []);

  return (
    <section
      id="skills"
      className="relative px-6 md:px-12 lg:px-20 xl:px-28 py-20 md:py-24"
      style={{ minHeight: '95vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      ref={ref}
    >
      {/* Header */}
      <motion.div
        className="text-center mb-16 md:mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <motion.span
          className="text-xs md:text-sm font-semibold tracking-[0.35em] uppercase mb-5 block"
          style={{ color: 'var(--neon-blue)' }}
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          Tech Arsenal
        </motion.span>
        <motion.h2
          className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Technical <span className="neon-text">Expertise</span>
        </motion.h2>
        <motion.p
          className="max-w-md mx-auto text-sm md:text-base"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          Technologies I work with — hover to explore each domain
        </motion.p>
      </motion.div>

      {/* Clusters Grid with Spotlight */}
      <motion.div
        ref={containerRef}
        className="relative max-w-6xl w-full mx-auto flex-1 flex items-center"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight(s => ({ ...s, visible: false }))}
      >
        {/* Spotlight radial glow */}
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl overflow-hidden"
          style={{
            background: spotlight.visible
              ? `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0,212,255,0.04) 0%, transparent 60%)`
              : 'none',
            transition: 'background 0.15s ease',
          }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 lg:gap-14 w-full">
          {clusters.map((cluster, i) => (
            <SkillCluster
              key={cluster.name}
              cluster={cluster}
              index={i}
              activeCluster={activeCluster}
              setActiveCluster={setActiveCluster}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
