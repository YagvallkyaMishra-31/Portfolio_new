import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiAcademicCap,
  HiCodeBracket,
  HiCloud,
  HiPaintBrush,
  HiArrowTopRightOnSquare,
} from 'react-icons/hi2';

const timelineItems = [
  {
    year: '2023',
    title: 'DSA Intensive Training',
    description:
      'Completed rigorous Data Structures & Algorithms training covering trees, graphs, dynamic programming, and competitive problem solving.',
    icon: HiCodeBracket,
    color: '#00d4ff',
    link: 'https://drive.google.com/file/d/1Wq4HatWepCRm_n5_VNVxT8aDH3m9c23B/view',
  },
  {
    year: '2023',
    title: 'NPTEL Cloud Computing',
    description:
      'Earned certification in Cloud Computing fundamentals including AWS services, containerization, and distributed systems architecture.',
    icon: HiCloud,
    color: '#a855f7',
    link: 'https://drive.google.com/file/d/1AshHEQCqwOJB1xUsBMYTqxS4Z1Nk2doh/view',
  },
  {
    year: '2024',
    title: 'freeCodeCamp Web Design',
    description:
      'Completed Responsive Web Design certification covering modern CSS, accessibility best practices, and mobile-first design principles.',
    icon: HiPaintBrush,
    color: '#22d3ee',
    link: 'https://www.freecodecamp.org/certification/fcc92f0a9b3-461e-4e74-a848-27539421c2a1/responsive-web-design',
  },
  {
    year: '2024',
    title: 'AI & Full-Stack Projects',
    description:
      'Built HireFlow and Sustainable Shopping Chatbot, applying AI/ML, full-stack development, and data engineering skills.',
    icon: HiAcademicCap,
    color: '#ec4899',
    link: null,
  },
];

export default function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="timeline" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span
          className="text-sm font-medium tracking-[0.3em] uppercase mb-4 block"
          style={{ color: 'var(--neon-cyan)' }}
        >
          My Journey
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          Learning <span className="neon-text">Timeline</span>
        </h2>
        <p className="max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Milestones and certifications that shaped my path
        </p>
      </motion.div>

      {/* Horizontal timeline */}
      <div className="relative max-w-6xl mx-auto">
        {/* Line */}
        <motion.div
          className="absolute top-[60px] left-0 right-0 h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), rgba(168,85,247,0.3), transparent)',
          }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {timelineItems.map((item, i) => {
            const Icon = item.icon;
            const hasLink = !!item.link;

            const cardContent = (
              <>
                {/* Year */}
                <span
                  className="text-xs font-bold tracking-widest"
                  style={{ color: item.color }}
                >
                  {item.year}
                </span>
                <h3
                  className="font-heading text-base font-semibold mt-2 mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.description}
                </p>

                {/* View hint — only for linked cards */}
                {hasLink && (
                  <div
                    className="flex items-center justify-center gap-1.5 text-[10px] font-medium mt-auto pt-1 opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                    style={{ color: item.color }}
                  >
                    <HiArrowTopRightOnSquare className="w-3 h-3" />
                    View Certificate
                  </div>
                )}
              </>
            );

            return (
              <motion.div
                key={item.title}
                className="relative pt-20"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.2, duration: 0.6 }}
              >
                {/* Node */}
                <motion.div
                  className="absolute top-[44px] left-1/2 -translate-x-1/2 z-10"
                  whileHover={{ scale: 1.3 }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: `${item.color}20`,
                      border: `2px solid ${item.color}`,
                      boxShadow: `0 0 15px ${item.color}30`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                </motion.div>

                {/* Card — wrapped in <a> if linked, else plain div */}
                {hasLink ? (
                  <motion.a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass rounded-xl p-5 text-center flex flex-col h-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-offset-2 block"
                    style={{ textDecoration: 'none' }}
                    whileHover={{
                      scale: 1.04,
                      boxShadow: `0 0 30px ${item.color}18, 0 8px 25px rgba(0,0,0,0.2)`,
                      borderColor: `${item.color}40`,
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  >
                    {cardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    className="glass rounded-xl p-5 text-center flex flex-col h-full cursor-default"
                    whileHover={{
                      boxShadow: `0 0 30px ${item.color}15`,
                    }}
                  >
                    {cardContent}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
