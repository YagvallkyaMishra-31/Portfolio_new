import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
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

  return (
    <motion.div
      ref={ref}
      className="relative mb-32 w-full"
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
        <div className="relative flex h-3 w-3 items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'var(--neon-blue)' }}></span>
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: 'var(--neon-blue)' }}></span>
        </div>
        <span
          className="text-sm font-semibold tracking-[0.2em] uppercase"
          style={{ color: 'var(--neon-blue)' }}
        >
          Live Project Snapshot
        </span>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Info */}
        <motion.div
          className="lg:col-span-4 lg:col-start-1 xl:col-span-4"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="font-heading text-4xl md:text-5xl font-bold mb-2">
            <span className="neon-text">HireFlow</span>
          </h3>
          <p
            className="text-lg mb-4 font-light"
            style={{ color: 'var(--text-secondary)' }}
          >
            AI-Powered Recruitment Platform
          </p>

          <p className="text-sm font-medium mb-8 flex items-center gap-2" style={{ color: 'var(--neon-purple)' }}>
             <HiSparkles className="w-4 h-4" />
             Production-ready recruitment engine
          </p>

          {/* Problem / Solution / Impact */}
          <div className="space-y-6 mb-8">
            {[
              {
                tag: 'Problem',
                icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
                text: 'Traditional hiring is slow, biased, and lacks intelligent resume screening.',
                color: '#ef4444'
              },
              {
                tag: 'Solution',
                icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
                text: 'AI-driven resume analysis with ATS scoring and intelligent candidate ranking.',
                color: '#eab308'
              },
              {
                tag: 'Impact',
                icon: <HiChartBar className="w-5 h-5" />,
                text: 'Reduced screening time by 70%, improved candidate-job fit accuracy.',
                color: '#22c55e'
              },
            ].map((item, i) => (
              <motion.div
                key={item.tag}
                className="glass rounded-xl p-4 border-l-2"
                style={{ borderLeftColor: item.color }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: item.color }}>{item.icon}</span>
                  <span
                    className="text-xs font-bold tracking-[0.1em] uppercase"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.tag}
                  </span>
                </div>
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
            {['React.js', 'Node.js', 'Python', 'NLP', 'MongoDB'].map(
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

        {/* Right: Browser Mockup Preview */}
        <motion.div
          className="relative lg:col-span-8 lg:col-start-5 xl:col-span-8 w-full group cursor-pointer mt-8 lg:mt-0"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          whileHover={{ scale: 1.015 }}
          onClick={() => window.open('https://hireflow-1-fjew.onrender.com', '_blank')}
        >
          <div 
            className="w-full glass-strong rounded-2xl overflow-hidden relative z-20 flex flex-col transition-all duration-300 bg-[#0f172a]"
            style={{
              border: '1px solid rgba(0, 212, 255, 0.2)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(168, 85, 247, 0.05)',
            }}
          >
            {/* Browser-like top bar */}
            <div 
               className="flex items-center px-4 py-3 shrink-0"
               style={{
                 background: 'linear-gradient(to bottom, rgba(30,41,59,0.95), rgba(15,23,42,0.95))',
                 borderBottom: '1px solid rgba(255,255,255,0.05)'
               }}
            >
              <div className="flex items-center gap-2 w-1/4">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-[0_0_10px_rgba(255,95,86,0.3)]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-[0_0_10px_rgba(255,189,46,0.3)]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-[0_0_10px_rgba(39,201,63,0.3)]" />
              </div>
              
              <div className="flex-1 flex justify-center">
                <div className="flex items-center justify-center gap-2 bg-black/40 px-4 py-1.5 rounded-md border border-white/5 w-full max-w-sm">
                  <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                  <span className="text-xs font-medium text-gray-300 tracking-wide truncate">
                    hireflow-1-fjew.onrender.com
                  </span>
                </div>
              </div>
              
              <div className="w-1/4 flex justify-end">
                <div className="p-1 rounded-md opacity-50 group-hover:opacity-100 transition-opacity bg-white/5 hover:bg-white/10">
                   <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                   </svg>
                </div>
              </div>
            </div>
            
            {/* Project Preview Image/Video */}
            <div className="relative w-full overflow-hidden aspect-[16/10] bg-black/50">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00d4ff]/10 to-[#a855f7]/10 z-0"/>
              
              <img
                src="/assets/hireflow-preview.webp"
                alt="HireFlow Application Preview"
                className="w-full h-full object-cover object-top relative z-10 opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-[1.03]"
                loading="lazy"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"; 
                }}
              />
              
              {/* Overlay with CTA */}
              <div className="absolute inset-0 z-20 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="px-6 py-3 rounded-full bg-black/60 border border-white/20 flex items-center gap-3 backdrop-blur-md transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_30px_rgba(0,212,255,0.3)]">
                  <span className="text-sm font-semibold text-white tracking-widest uppercase">Launch Live APP</span>
                  <svg className="w-5 h-5 text-[#00d4ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Glow effect dynamically increasing on hover */}
          <div
            className="absolute -inset-4 -z-10 rounded-3xl opacity-30 blur-2xl group-hover:opacity-60 group-hover:blur-3xl transition-all duration-500 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.5), rgba(168,85,247,0.5))',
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
