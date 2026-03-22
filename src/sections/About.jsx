import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiLightBulb,
  HiPresentationChartLine,
  HiBolt,
  HiPuzzlePiece,
  HiHeart,
  HiRocketLaunch,
} from 'react-icons/hi2';

const traits = [
  {
    icon: HiLightBulb,
    title: 'Problem Solver',
    description:
      'I thrive on breaking down complex challenges into elegant, efficient solutions using algorithmic thinking and creative approach.',
    color: '#00d4ff',
  },
  {
    icon: HiPresentationChartLine,
    title: 'Analytical Thinker',
    description:
      'Data-driven decision maker who leverages insights and metrics to build smarter systems and optimize performance.',
    color: '#a855f7',
  },
  {
    icon: HiBolt,
    title: 'Adaptable Learner',
    description:
      'Quick to master new technologies and frameworks. From AI/ML to full-stack — I embrace every learning curve.',
    color: '#22d3ee',
  },
  {
    icon: HiPuzzlePiece,
    title: 'Systems Thinker',
    description:
      'I see the big picture — designing scalable architectures that connect front-end, back-end, and AI seamlessly.',
    color: '#ec4899',
  },
  {
    icon: HiHeart,
    title: 'Passionate Builder',
    description:
      'Every project is a chance to create something meaningful. I craft with care, attention to detail, and genuine enthusiasm.',
    color: '#f59e0b',
  },
  {
    icon: HiRocketLaunch,
    title: 'Impact Focused',
    description:
      'Not just code — I build products that solve real-world problems and create measurable value for users.',
    color: '#10b981',
  },
];

function FlipCard({ trait, index }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = trait.icon;

  return (
    <motion.div
      className="perspective-1000 h-56 cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onClick={() => setFlipped(!flipped)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 glass rounded-2xl flex flex-col items-center justify-center gap-4 p-6"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <motion.div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: `${trait.color}15`,
              border: `1px solid ${trait.color}30`,
            }}
            whileHover={{ rotate: 10 }}
          >
            <Icon className="w-7 h-7" style={{ color: trait.color }} />
          </motion.div>
          <h3
            className="font-heading text-lg font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {trait.title}
          </h3>
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Hover to learn more →
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 glass rounded-2xl flex flex-col items-center justify-center p-6 text-center"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderColor: `${trait.color}30`,
          }}
        >
          <h3
            className="font-heading text-base font-semibold mb-3"
            style={{ color: trait.color }}
          >
            {trait.title}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {trait.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span
          className="text-sm font-medium tracking-[0.3em] uppercase mb-4 block"
          style={{ color: 'var(--neon-pink)' }}
        >
          Who I Am
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          About <span className="neon-text">Me</span>
        </h2>
        <p
          className="max-w-2xl mx-auto text-base leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          I&apos;m a Computer Science student passionate about building AI-powered
          applications and scalable web systems. I believe in writing code that
          not only works — but makes an impact.
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {traits.map((trait, i) => (
          <FlipCard key={trait.title} trait={trait} index={i} />
        ))}
      </div>
    </section>
  );
}
