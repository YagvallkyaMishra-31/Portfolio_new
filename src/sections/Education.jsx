import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const educationData = [
  {
    id: 'matriculation',
    degree: 'Matriculation',
    institution: 'Vinayak Senior Secondary School',
    location: 'Rajasthan, India',
    duration: 'Aug 2019 – May 2020',
    score: '89.17%',
    scoreLabel: 'Percentage',
    icon: '🏫',
    current: false,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'Vinayak Senior Secondary School',
    location: 'Rajasthan, India',
    duration: 'Aug 2021 – May 2022',
    score: '83.60%',
    scoreLabel: 'Percentage',
    icon: '🏫',
    current: false,
  },
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science',
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    duration: 'Aug 2023 – Present',
    score: '7.31',
    scoreLabel: 'CGPA',
    icon: '🎓',
    current: true,
  },
];

/* ─── Education Card ─── */
function EducationCard({ item, index, total }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      className="relative flex-shrink-0 w-full md:w-auto md:flex-1"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.3 + index * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="relative rounded-2xl p-7 md:p-8 h-full overflow-hidden"
        style={{
          background: 'var(--glass-bg)',
          backdropFilter: hovered ? 'blur(50px)' : 'blur(30px)',
          WebkitBackdropFilter: hovered ? 'blur(50px)' : 'blur(30px)',
          border: item.current
            ? '1px solid rgba(0,212,255,0.2)'
            : '1px solid var(--glass-border)',
          boxShadow: hovered
            ? item.current
              ? '0 8px 40px rgba(0,212,255,0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
              : '0 8px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.03)'
            : '0 4px 20px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.02)',
          transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        animate={{
          scale: hovered ? 1.03 : 1,
          y: hovered ? -4 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Current badge */}
        {item.current && (
          <div className="absolute top-4 right-4">
            <motion.span
              className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15))',
                color: 'var(--neon-blue)',
                border: '1px solid rgba(0,212,255,0.2)',
              }}
              animate={{ boxShadow: ['0 0 8px rgba(0,212,255,0.1)', '0 0 16px rgba(0,212,255,0.2)', '0 0 8px rgba(0,212,255,0.1)'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              Current
            </motion.span>
          </div>
        )}

        {/* Icon */}
        <div className="text-3xl mb-4">{item.icon}</div>

        {/* Step number */}
        <div
          className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3"
          style={{ color: 'var(--text-secondary)' }}
        >
          Step {index + 1} of {total}
        </div>

        {/* Degree */}
        <h3
          className="font-heading text-lg md:text-xl font-bold mb-2 leading-snug"
          style={{
            color: item.current ? 'var(--neon-blue)' : 'var(--text-primary)',
          }}
        >
          {item.degree}
        </h3>

        {/* Institution */}
        <p
          className="text-sm font-medium mb-1"
          style={{ color: 'var(--text-primary)' }}
        >
          {item.institution}
        </p>
        <p
          className="text-xs mb-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          {item.location}
        </p>

        {/* Duration + Score */}
        <div className="flex items-center gap-3 flex-wrap">
          <span
            className="text-xs font-medium px-3 py-1.5 rounded-lg"
            style={{
              background: 'rgba(0,212,255,0.06)',
              color: 'var(--text-secondary)',
              border: '1px solid rgba(0,212,255,0.08)',
            }}
          >
            {item.duration}
          </span>
          <span
            className="text-xs font-bold px-3 py-1.5 rounded-lg"
            style={{
              background: item.current
                ? 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))'
                : 'rgba(168,85,247,0.06)',
              color: item.current ? 'var(--neon-blue)' : 'var(--neon-purple)',
              border: `1px solid ${item.current ? 'rgba(0,212,255,0.15)' : 'rgba(168,85,247,0.1)'}`,
            }}
          >
            {item.scoreLabel}: {item.score}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Education Section ─── */
export default function Education() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  // Scroll-driven progress line
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="education"
      className="relative px-6 md:px-12 lg:px-20 xl:px-28 py-20 md:py-28"
      style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      ref={sectionRef}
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
          Academic Journey
        </motion.span>
        <motion.h2
          className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Edu<span className="neon-text">cation</span>
        </motion.h2>
        <motion.p
          className="max-w-md mx-auto text-sm md:text-base"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          My academic foundation and growth
        </motion.p>
      </motion.div>

      {/* Progress line + Cards */}
      <div className="max-w-6xl w-full mx-auto">
        {/* Animated progress line */}
        <div className="relative mb-10 hidden md:block" ref={lineRef}>
          <div
            className="h-[2px] w-full rounded-full"
            style={{ background: 'var(--glass-border)' }}
          />
          <motion.div
            className="absolute top-0 left-0 h-[2px] rounded-full"
            style={{
              width: lineWidth,
              background: 'linear-gradient(90deg, var(--neon-blue), var(--neon-purple))',
              boxShadow: '0 0 12px rgba(0,212,255,0.3)',
            }}
          />
          {/* Step dots on the line */}
          {educationData.map((_, i) => {
            const pct = (i / (educationData.length - 1)) * 100;
            return (
              <motion.div
                key={i}
                className="absolute -top-[5px] w-3 h-3 rounded-full"
                style={{
                  left: `${pct}%`,
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
                  boxShadow: '0 0 8px rgba(0,212,255,0.3)',
                }}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.2, type: 'spring', stiffness: 300 }}
              />
            );
          })}
        </div>

        {/* Cards row */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          {educationData.map((item, i) => (
            <EducationCard
              key={item.id}
              item={item}
              index={i}
              total={educationData.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
