import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  HiEnvelope,
  HiPaperAirplane,
  HiCheckCircle,
  HiClipboardDocument,
  HiClipboardDocumentCheck,
} from 'react-icons/hi2';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa6';

const EMAIL = 'yagyamishra034@gmail.com';

const socials = [
  {
    name: 'LinkedIn',
    icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/yagvallkyamishra',
    subtitle: '@yagvallkyamishra',
    color: '#0077b5',
  },
  {
    name: 'GitHub',
    icon: FaGithub,
    href: 'https://github.com/YagvallkyaMishra-31',
    subtitle: '@YagvallkyaMishra-31',
    color: '#8b5cf6',
  },
  {
    name: 'Email',
    icon: HiEnvelope,
    href: `mailto:${EMAIL}`,
    subtitle: EMAIL,
    color: '#00d4ff',
  },
];

// ⚠️ Replace with your Web3Forms access key (get it at https://web3forms.com)
const WEB3FORMS_KEY = '4cf66efe-f272-4268-99c5-29643cca8ef1';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact: ${formData.name}`,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 4000);
      } else {
        setError('Failed to send. Please try again or email me directly.');
      }
    } catch {
      setError('Network error. Please try again or email me directly.');
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="section-padding relative pb-32" ref={ref}>
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span
          className="text-sm font-medium tracking-[0.3em] uppercase mb-4 block"
          style={{ color: 'var(--neon-blue)' }}
        >
          Let&apos;s Connect
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          Get In <span className="neon-text">Touch</span>
        </h2>
        <p className="max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Have an idea, project, or opportunity? I&apos;d love to hear from you.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-10">
        {/* Form */}
        <motion.form
          className="lg:col-span-3 glass-strong rounded-2xl p-8 space-y-6 relative overflow-hidden"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* Success overlay */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-2xl"
                style={{ background: 'var(--glass-bg)', backdropFilter: 'blur(20px)' }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
                >
                  <HiCheckCircle
                    className="w-16 h-16 mb-4"
                    style={{ color: 'var(--neon-blue)' }}
                  />
                </motion.div>
                <motion.h3
                  className="font-heading text-xl font-semibold neon-text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Message Sent!
                </motion.h3>
                <motion.p
                  className="text-sm mt-2"
                  style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  I&apos;ll get back to you soon ✨
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input fields */}
          {['name', 'email'].map((field) => (
            <div key={field} className="relative group">
              <input
                type={field === 'email' ? 'email' : 'text'}
                required
                value={formData[field]}
                onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                onFocus={() => setFocusedField(field)}
                onBlur={() => setFocusedField(null)}
                className="w-full px-4 py-3.5 rounded-xl bg-transparent outline-none text-sm peer transition-all duration-300"
                style={{
                  border: `1px solid ${focusedField === field ? 'rgba(0,212,255,0.4)' : 'var(--glass-border)'}`,
                  color: 'var(--text-primary)',
                  boxShadow: focusedField === field ? '0 0 20px rgba(0,212,255,0.08)' : 'none',
                }}
                placeholder=" "
                id={`contact-${field}`}
              />
              <label
                htmlFor={`contact-${field}`}
                className="absolute left-4 top-3.5 text-sm transition-all duration-300 pointer-events-none
                  peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                  peer-focus:top-[-8px] peer-focus:text-xs peer-focus:px-1.5
                  peer-[:not(:placeholder-shown)]:top-[-8px] peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:px-1.5"
                style={{
                  color: focusedField === field ? 'var(--neon-blue)' : 'var(--text-secondary)',
                  background: 'var(--bg-primary)',
                  borderRadius: '4px',
                }}
              >
                {field === 'name' ? 'Your Name' : 'Your Email'}
              </label>
            </div>
          ))}

          <div className="relative group">
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              onFocus={() => setFocusedField('message')}
              onBlur={() => setFocusedField(null)}
              className="w-full px-4 py-3.5 rounded-xl bg-transparent outline-none text-sm resize-none peer transition-all duration-300"
              style={{
                border: `1px solid ${focusedField === 'message' ? 'rgba(0,212,255,0.4)' : 'var(--glass-border)'}`,
                color: 'var(--text-primary)',
                boxShadow: focusedField === 'message' ? '0 0 20px rgba(0,212,255,0.08)' : 'none',
              }}
              placeholder=" "
              id="contact-message"
            />
            <label
              htmlFor="contact-message"
              className="absolute left-4 top-3.5 text-sm transition-all duration-300 pointer-events-none
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                peer-focus:top-[-8px] peer-focus:text-xs peer-focus:px-1.5
                peer-[:not(:placeholder-shown)]:top-[-8px] peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:px-1.5"
              style={{
                color: focusedField === 'message' ? 'var(--neon-blue)' : 'var(--text-secondary)',
                background: 'var(--bg-primary)',
                borderRadius: '4px',
              }}
            >
              Your Message
            </label>
          </div>

          <motion.button
            type="submit"
            disabled={sending}
            className="w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
            }}
            whileHover={sending ? {} : { scale: 1.01, boxShadow: '0 0 25px rgba(0,212,255,0.25)' }}
            whileTap={sending ? {} : { scale: 0.98 }}
          >
            {sending ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
                Sending...
              </>
            ) : (
              <>
                <HiPaperAirplane className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                Send Message
              </>
            )}
          </motion.button>

          {/* Error message */}
          <AnimatePresence>
            {error && (
              <motion.p
                className="text-sm text-center"
                style={{ color: '#f87171' }}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>

        {/* Right column: Socials + Email copy */}
        <motion.div
          className="lg:col-span-2 flex flex-col justify-center gap-4"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {/* Email copy card */}
          <motion.div
            className="glass-strong rounded-2xl p-5 flex items-center justify-between gap-3 cursor-pointer group"
            onClick={copyEmail}
            whileHover={{ boxShadow: '0 0 25px rgba(0,212,255,0.12)' }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.55 }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:shadow-lg"
                style={{
                  background: 'rgba(0,212,255,0.12)',
                  border: '1px solid rgba(0,212,255,0.2)',
                }}
              >
                <HiEnvelope className="w-5 h-5" style={{ color: '#00d4ff' }} />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium mb-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Email me at
                </div>
                <div className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                  {EMAIL}
                </div>
              </div>
            </div>
            <motion.div
              className="flex-shrink-0"
              animate={copied ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {copied ? (
                <HiClipboardDocumentCheck className="w-5 h-5" style={{ color: '#22d3ee' }} />
              ) : (
                <HiClipboardDocument
                  className="w-5 h-5 opacity-40 group-hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--text-secondary)' }}
                />
              )}
            </motion.div>
          </motion.div>

          {/* Copied toast */}
          <AnimatePresence>
            {copied && (
              <motion.div
                className="text-center text-xs font-medium py-1"
                style={{ color: '#22d3ee' }}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                ✓ Email copied to clipboard
              </motion.div>
            )}
          </AnimatePresence>

          {/* Social links */}
          {socials.filter(s => s.name !== 'Email').map((social, i) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-2xl p-4 flex items-center gap-4 group transition-all duration-300"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.65 + i * 0.1 }}
                whileHover={{
                  boxShadow: `0 0 25px ${social.color}18`,
                  y: -2,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: `${social.color}12`,
                    border: `1px solid ${social.color}25`,
                  }}
                >
                  <Icon
                    className="w-5 h-5 transition-all duration-300 group-hover:scale-110"
                    style={{ color: social.color }}
                  />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {social.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {social.subtitle}
                  </div>
                </div>
              </motion.a>
            );
          })}

          {/* Easter egg hint */}
          <div className="glass rounded-xl p-4 mt-1">
            <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              💡 <span style={{ color: 'var(--text-primary)' }}>Fun fact:</span> Try
              the Konami code (↑↑↓↓←→←→BA) anywhere on this site for a surprise!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
