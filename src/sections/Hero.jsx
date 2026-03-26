import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { HiArrowDown, HiArrowDownTray } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const heroSocials = [
  {
    name: 'GitHub',
    icon: FaGithub,
    href: 'https://github.com/YagvallkyaMishra-31',
    tooltip: 'View GitHub',
    color: '#8b5cf6',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/yagvallkyamishra',
    tooltip: 'View LinkedIn',
    color: '#0077b5',
  },
];

export default function Hero() {
  const [hoveredSocial, setHoveredSocial] = useState(null);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden"
    >
      {/* Floating orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)',
          top: '-10%',
          right: '-10%',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)',
          bottom: '-5%',
          left: '-5%',
        }}
        animate={{
          scale: [1.1, 1, 1.1],
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full opacity-15"
        style={{
          background:
            'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)',
          top: '40%',
          left: '50%',
        }}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 px-4 lg:px-8">
        {/* Left: Text Content */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left w-full mt-8 lg:mt-0">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.8, duration: 0.6 }}
          >
            <span
              className="inline-block text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-6"
              style={{ color: 'var(--neon-blue)' }}
            >
              Welcome to my world
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="font-heading text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.0, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&apos;m{' '}
            <span className="neon-text">Yagvallkya</span>
          </motion.h1>

          {/* Typing animation */}
          <motion.div
            className="text-lg md:text-2xl font-light mb-10 h-16 w-full"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4.4, duration: 0.5 }}
          >
            <TypeAnimation
              sequence={[
                'I build AI-powered systems',
                2000,
                'I craft scalable web applications',
                2000,
                'I solve complex problems with code',
                2000,
                'I turn data into intelligent solutions',
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start w-full sm:w-auto"
          >
            <motion.button
              className="group relative px-6 py-4 rounded-2xl font-medium text-white overflow-hidden w-full sm:w-auto"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span className="relative z-10 whitespace-nowrap">Explore My Work</span>
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background:
                    'linear-gradient(135deg, #a855f7, #ec4899)',
                }}
              />
            </motion.button>

            {/* Download CV Button */}
            <motion.a
              href="/assets/YASH_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="group px-6 py-4 rounded-2xl font-medium flex items-center justify-center gap-2.5 cursor-pointer w-full sm:w-auto"
              style={{
                background: 'var(--glass-bg)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 212, 255, 0.15)',
                color: 'var(--text-primary)',
                boxShadow: '0 0 20px rgba(0, 212, 255, 0.06)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(0, 212, 255, 0.18), 0 0 60px rgba(168, 85, 247, 0.08)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              <HiArrowDownTray className="w-5 h-5 transition-transform group-hover:translate-y-0.5" style={{ color: 'var(--neon-blue)' }} />
              <span className="whitespace-nowrap">Download CV</span>
            </motion.a>

            <motion.button
              className="px-6 py-4 rounded-2xl font-medium glass glow-hover w-full sm:w-auto whitespace-nowrap"
              style={{ color: 'var(--text-primary)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Get In Touch
            </motion.button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="flex items-center justify-center lg:justify-start gap-5 mt-8"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 5.2, duration: 0.5 }}
          >
            {heroSocials.map((social) => {
              const Icon = social.icon;
              const isHovered = hoveredSocial === social.name;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center w-11 h-11 rounded-xl cursor-pointer"
                  style={{
                    background: `${social.color}12`,
                    border: `1px solid ${social.color}25`,
                    transition: 'box-shadow 0.35s ease',
                  }}
                  whileHover={{
                    scale: 1.15,
                    boxShadow: `0 0 20px ${social.color}30, 0 0 40px ${social.color}10`,
                  }}
                  whileTap={{ scale: 0.92 }}
                  onMouseEnter={() => setHoveredSocial(social.name)}
                  onMouseLeave={() => setHoveredSocial(null)}
                >
                  <Icon className="w-5 h-5" style={{ color: social.color }} />

                  {/* Tooltip */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        className="absolute -top-10 text-[11px] font-medium px-2.5 py-1 rounded-lg glass whitespace-nowrap pointer-events-none"
                        style={{ color: 'var(--text-primary)' }}
                        initial={{ opacity: 0, y: 4, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.9 }}
                        transition={{ duration: 0.15 }}
                      >
                        {social.tooltip}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        {/* Right: Profile Image Container */}
        <motion.div
          className="flex-1 relative w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg mx-auto lg:mx-0 mb-10 lg:mb-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 4.2, duration: 0.8, type: 'spring' }}
        >
          {/* Animated gradient glowing border */}
          <motion.div
            className="absolute -inset-1.5 rounded-[2rem] opacity-70 blur-lg"
            style={{
              background: 'linear-gradient(45deg, #00d4ff, #a855f7, #00d4ff)',
              backgroundSize: '200% 200%',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />

          {/* Image Panel */}
          <motion.div
            className="relative glass rounded-[2rem] p-2 overflow-hidden aspect-[4/5] z-10"
            style={{
              border: '1px solid rgba(0, 212, 255, 0.2)',
              boxShadow: '0 0 30px rgba(0, 212, 255, 0.1), inset 0 0 20px rgba(168, 85, 247, 0.05)',
              transformStyle: 'preserve-3d',
            }}
            whileHover={{
              scale: 1.03,
              rotateX: 5,
              rotateY: -5,
              boxShadow: '0 0 50px rgba(0, 212, 255, 0.25), inset 0 0 30px rgba(168, 85, 247, 0.1)',
            }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative group bg-gray-900">
              <img
                src="/assets/img.jpeg"
                alt="Yagvallkya Mishra"
                className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
                loading="eager"
              />
              {/* Gradient Overlay for integration */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-80 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00d4ff]/10 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Decorative floating badge */}
          <motion.div
            className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 md:-left-8 md:right-auto px-5 py-2.5 rounded-full border border-white/10 flex items-center gap-3 backdrop-blur-xl z-20"
            style={{
              background: 'linear-gradient(135deg, rgba(15,23,42,0.8), rgba(30,41,59,0.8))',
              boxShadow: '0 8px 32px rgba(0, 212, 255, 0.15)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.8, duration: 0.6, type: 'spring' }}
            whileHover={{ y: -5, scale: 1.05 }}
          >
            <div className="relative flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#00d4ff] animate-pulse" />
              <div className="absolute w-4 h-4 rounded-full bg-[#00d4ff]/40 animate-ping" />
            </div>
            <span className="text-sm font-semibold text-white tracking-wide whitespace-nowrap">AI Developer</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <HiArrowDown
            className="w-6 h-6"
            style={{ color: 'var(--text-secondary)' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
