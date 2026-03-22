import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiSparkles,
  HiChartBar,
  HiUsers,
  HiCpuChip,
  HiChatBubbleLeftRight,
  HiGlobeAlt,
} from 'react-icons/hi2';

/* ─── HireFlow Case Study ─── */
function HireFlowProject() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const metrics = [
    { label: 'ATS Score Accuracy', value: '94%', icon: HiChartBar },
    { label: 'Resume Analysis Time', value: '<3s', icon: HiCpuChip },
    { label: 'User Satisfaction', value: '4.8/5', icon: HiUsers },
  ];

  return (
    <motion.div
      ref={ref}
      className="relative mb-32"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      {/* Featured badge */}
      <motion.div
        className="flex items-center gap-2 mb-8"
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.2 }}
      >
        <HiSparkles className="w-5 h-5" style={{ color: 'var(--neon-blue)' }} />
        <span
          className="text-sm font-semibold tracking-[0.2em] uppercase"
          style={{ color: 'var(--neon-blue)' }}
        >
          Featured Project
        </span>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="font-heading text-4xl md:text-5xl font-bold mb-2">
            <span className="neon-text">HireFlow</span>
          </h3>
          <p
            className="text-lg mb-6 font-light"
            style={{ color: 'var(--text-secondary)' }}
          >
            AI-Powered Recruitment Platform
          </p>

          {/* Problem / Solution / Impact */}
          <div className="space-y-6 mb-8">
            {[
              {
                tag: 'Problem',
                text: 'Traditional hiring is slow, biased, and lacks intelligent resume screening — leaving both recruiters and candidates frustrated.',
              },
              {
                tag: 'Solution',
                text: 'AI-driven resume analysis engine with ATS scoring, skill matching, and intelligent candidate ranking powered by NLP models.',
              },
              {
                tag: 'Impact',
                text: 'Reduced screening time by 70%, improved candidate-job fit accuracy, and created a fair, data-driven evaluation pipeline.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.tag}
                className="glass rounded-xl p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15 }}
              >
                <span
                  className="text-xs font-bold tracking-widest uppercase mb-1 block"
                  style={{ color: 'var(--neon-blue)' }}
                >
                  {item.tag}
                </span>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {['React.js', 'Node.js', 'Python', 'NLP', 'MongoDB', 'Express.js'].map(
              (tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-3 py-1 rounded-full glass"
                  style={{ color: 'var(--neon-purple)' }}
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Right: Dashboard mock */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div className="glass-strong rounded-2xl p-6 overflow-hidden">
            {/* Mock top bar */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span
                className="ml-4 text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                HireFlow Dashboard
              </span>
            </div>

            {/* Metrics row */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {metrics.map((m, i) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={m.label}
                    className="glass rounded-xl p-3 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    <Icon
                      className="w-5 h-5 mx-auto mb-1"
                      style={{ color: 'var(--neon-blue)' }}
                    />
                    <div className="text-xl font-bold neon-text">
                      {m.value}
                    </div>
                    <div
                      className="text-[10px] mt-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {m.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* ATS Score bar */}
            <div className="glass rounded-xl p-4">
              <div className="flex justify-between mb-2">
                <span
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Resume ATS Score
                </span>
                <span
                  className="text-xs font-bold"
                  style={{ color: 'var(--neon-blue)' }}
                >
                  87/100
                </span>
              </div>
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: 'rgba(0,212,255,0.1)' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #00d4ff, #a855f7)',
                  }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '87%' } : {}}
                  transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
                />
              </div>

              {/* Skill match tags */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {['Python ✓', 'React ✓', 'ML ✓', 'SQL ✓', 'Docker ✗'].map(
                  (s) => (
                    <span
                      key={s}
                      className="text-[10px] px-2 py-0.5 rounded-full"
                      style={{
                        background: s.includes('✓')
                          ? 'rgba(0,212,255,0.15)'
                          : 'rgba(239,68,68,0.15)',
                        color: s.includes('✓') ? '#00d4ff' : '#ef4444',
                      }}
                    >
                      {s}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Glow effect behind dashboard */}
          <div
            className="absolute -inset-4 -z-10 rounded-3xl opacity-30 blur-3xl"
            style={{
              background:
                'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.2))',
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─── Chatbot Project ─── */
function ChatbotProject() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeMsg, setActiveMsg] = useState(3);

  const messages = [
    { role: 'user', text: "I'm looking for eco-friendly alternatives to plastic bags" },
    {
      role: 'bot',
      text: "Great choice! 🌱 Here are sustainable alternatives ranked by eco-impact:\n\n1. Reusable cotton tote bags\n2. Jute/hemp bags\n3. Recycled polyester bags\n\nWould you like personalized recommendations based on your usage?",
    },
    { role: 'user', text: 'Yes, I usually carry heavy groceries' },
    {
      role: 'bot',
      text: "For heavy groceries, I recommend reinforced jute bags — they're durable, biodegradable, and support fair-trade farmers. Here are 3 top-rated options near you! 🛒",
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Chat UI */}
        <motion.div
          className="glass-strong rounded-2xl overflow-hidden order-2 lg:order-1"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {/* Chat header */}
          <div
            className="px-5 py-3 flex items-center gap-3"
            style={{
              borderBottom: '1px solid var(--glass-border)',
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(34,211,238,0.15)' }}
            >
              <HiChatBubbleLeftRight
                className="w-4 h-4"
                style={{ color: '#22d3ee' }}
              />
            </div>
            <div>
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                EcoBot
              </div>
              <div className="text-[10px]" style={{ color: 'var(--neon-cyan)' }}>
                ● Powered by Gemini API
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 min-h-[280px]">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView && i <= activeMsg ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.3 }}
              >
                <div
                  className="max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line"
                  style={{
                    background:
                      msg.role === 'user'
                        ? 'linear-gradient(135deg, #00d4ff, #a855f7)'
                        : 'var(--glass-bg)',
                    color:
                      msg.role === 'user' ? '#fff' : 'var(--text-primary)',
                    border:
                      msg.role === 'bot'
                        ? '1px solid var(--glass-border)'
                        : 'none',
                  }}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input mock */}
          <div
            className="px-4 py-3 flex items-center gap-3"
            style={{ borderTop: '1px solid var(--glass-border)' }}
          >
            <div
              className="flex-1 h-9 rounded-full px-4 flex items-center text-xs"
              style={{
                background: 'rgba(0,0,0,0.2)',
                color: 'var(--text-secondary)',
              }}
            >
              Type a message...
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)' }}
            >
              <span className="text-white text-xs">▶</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Info */}
        <motion.div
          className="order-1 lg:order-2"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <HiGlobeAlt className="w-5 h-5" style={{ color: '#22d3ee' }} />
            <span
              className="text-sm font-semibold tracking-[0.15em] uppercase"
              style={{ color: '#22d3ee' }}
            >
              AI-Powered
            </span>
          </div>
          <h3 className="font-heading text-3xl md:text-4xl font-bold mb-3">
            Sustainable Shopping{' '}
            <span className="neon-text">Chatbot</span>
          </h3>
          <p
            className="text-base mb-6 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            An intelligent chatbot that helps users discover eco-friendly product
            alternatives. Powered by the Gemini API, it delivers personalized
            recommendations based on usage patterns and sustainability impact.
          </p>

          <div className="space-y-3 mb-6">
            {[
              'Gemini API integration for natural conversations',
              'Personalized eco-impact scoring',
              'Context-aware product recommendations',
            ].map((feat, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.15 }}
              >
                <span style={{ color: 'var(--neon-cyan)' }}>✦</span>
                <span
                  className="text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {feat}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {['Gemini API', 'React.js', 'Node.js', 'NLP', 'MongoDB'].map(
              (tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-3 py-1 rounded-full glass"
                  style={{ color: '#22d3ee' }}
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─── Projects Section ─── */
export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="section-padding relative" ref={ref}>
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span
          className="text-sm font-medium tracking-[0.3em] uppercase mb-4 block"
          style={{ color: 'var(--neon-purple)' }}
        >
          Selected Work
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          Featured <span className="neon-text">Projects</span>
        </h2>
        <p className="max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Real-world applications showcasing AI, full-stack, and data-driven solutions
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <HireFlowProject />
        <ChatbotProject />
      </div>
    </section>
  );
}
