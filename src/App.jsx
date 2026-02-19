import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Zap, ArrowRight, ChevronRight, Dna,
  Video, Globe, Sparkles, Play,
  Mail
} from 'lucide-react'

/* =========================================
   Animation Variants
   ========================================= */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
}

/* =========================================
   Hero — Floating Platform Logos (CSS-only)
   ========================================= */
const floatingLogos = [
  {
    id: 'yt',
    label: 'YouTube',
    svg: (
      <svg viewBox="0 0 48 48" width="28" height="28">
        <rect width="48" height="48" rx="12" fill="#FF0000" />
        <polygon points="20,14 20,34 34,24" fill="white" />
      </svg>
    ),
  },
  {
    id: 'ig',
    label: 'Instagram',
    svg: (
      <svg viewBox="0 0 48 48" width="28" height="28">
        <defs>
          <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="25%" stopColor="#fa7e1e" />
            <stop offset="50%" stopColor="#d62976" />
            <stop offset="75%" stopColor="#962fbf" />
            <stop offset="100%" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#igGrad)" />
        <rect x="12" y="12" width="24" height="24" rx="7" fill="none" stroke="white" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="6" fill="none" stroke="white" strokeWidth="2.5" />
        <circle cx="33" cy="15" r="2" fill="white" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    svg: (
      <svg viewBox="0 0 48 48" width="28" height="28">
        <rect width="48" height="48" rx="12" fill="#000" />
        <path d="M13 13L22.5 25.5L13 35H16L24 27.5L30 35H36L26 22L35 13H32L25 20L19 13H13Z" fill="white" />
      </svg>
    ),
  },
  {
    id: 'li',
    label: 'LinkedIn',
    svg: (
      <svg viewBox="0 0 48 48" width="28" height="28">
        <rect width="48" height="48" rx="12" fill="#0A66C2" />
        <path d="M16 20v12h4V20h-4zm2-6a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm8 6c-2 0-3.5 1-4 2v-2h-4v12h4v-6c0-2 1-3 2.5-3s2.5 1 2.5 3v6h4V26c0-4-2.5-6-5-6z" fill="white" />
      </svg>
    ),
  },
  {
    id: 'rd',
    label: 'Reddit',
    svg: (
      <svg viewBox="0 0 48 48" width="28" height="28">
        <circle cx="24" cy="24" r="24" fill="#FF4500" />
        <ellipse cx="24" cy="28" rx="12" ry="8" fill="white" />
        <circle cx="19" cy="27" r="2" fill="#FF4500" />
        <circle cx="29" cy="27" r="2" fill="#FF4500" />
        <circle cx="30" cy="12" r="4" fill="white" stroke="#FF4500" strokeWidth="1" />
        <line x1="24" y1="8" x2="30" y2="12" stroke="white" strokeWidth="2" />
        <circle cx="24" cy="8" r="3" fill="white" />
      </svg>
    ),
  },
]

/* =========================================
   Hero — Sparse Ambient Particles
   ========================================= */
function HeroParticles() {
  const particles = useState(() => {
    const items = []
    for (let i = 0; i < 16; i++) {
      items.push({
        left: `${8 + Math.random() * 84}%`,
        top: `${5 + Math.random() * 90}%`,
        size: 2 + Math.random() * 3,
        opacity: 0.08 + Math.random() * 0.15,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 6,
        color: ['#ff6d5a', '#a855f7', '#5b7fff', '#ffffff'][Math.floor(Math.random() * 4)],
      })
    }
    return items
  })[0]

  return (
    <div className="hero-particles" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="hero-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

/* =========================================
   Section Wrapper
   ========================================= */
function Section({ children, className = '', id }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`section ${className}`}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
    >
      {children}
    </motion.section>
  )
}

/* =========================================
   MAIN APP
   ========================================= */
export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="navbar" style={{
        borderBottomColor: scrolled ? 'var(--border)' : 'transparent',
        background: scrolled ? 'rgba(5,5,5,0.92)' : 'transparent',
      }}>
        <div className="navbar-inner">
          <a href="#" className="navbar-logo">
            <div className="navbar-logo-icon">
              <Dna size={18} color="white" />
            </div>
            Content DNA
          </a>

          <ul className="navbar-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#pipeline">How It Works</a></li>
          </ul>

          <div>
            <button className="btn-primary">
              Get Early Access
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </nav>

      {/* ===== HERO — Clean Constellation ===== */}
      <section className="hero">
        {/* Ambient glow behind headline */}
        <div className="hero-glow" aria-hidden="true" />

        {/* Sparse floating particles for depth */}
        <HeroParticles />

        {/* Floating social media logos at fixed positions */}
        <div className="hero-logos" aria-hidden="true">
          {floatingLogos.map((logo) => (
            <div key={logo.id} className={`floating-logo floating-logo-${logo.id}`} title={logo.label}>
              {logo.svg}
            </div>
          ))}
        </div>

        {/* Content */}
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div className="hero-badge" variants={fadeUp}>
            <Zap size={14} />
            Video-First Growth Engine
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp}>
            One Video.<br />
            <span className="gradient-text">Every Platform.</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp}>
            Content DNA extracts your video's intelligence, builds a content map,
            and publishes native posts to YouTube, X, LinkedIn & Instagram — automatically.
          </motion.p>

          <motion.div className="hero-ctas" variants={fadeUp}>
            <button className="btn-primary" style={{ padding: '14px 32px', fontSize: 15 }}>
              <Zap size={16} />
              Get Early Access
            </button>
            <button className="btn-secondary">
              Watch Demo
              <Play size={14} />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== SERVICES — What You Get ===== */}
      <Section id="services">
        <div className="container">
          <div className="section-header">
            <motion.span className="section-label" variants={fadeUp}>
              <Sparkles size={14} />
              What We Do
            </motion.span>
            <motion.h2 className="section-title" variants={fadeUp}>
              Extract. Structure. <span className="gradient-text">Multiply.</span>
            </motion.h2>
            <motion.p className="section-subtitle" variants={fadeUp}>
              Three steps. One video in, weeks of content out.
            </motion.p>
          </div>

          <motion.div className="services-grid" variants={staggerContainer}>
            {[
              {
                num: '01',
                icon: '🎬',
                title: 'Extract',
                desc: 'AI breaks your video into key moments — emotional spikes, quotable lines, and shareable clips.',
                color: '#ff6d5a',
              },
              {
                num: '02',
                icon: '🧬',
                title: 'Structure',
                desc: 'Builds your Content DNA — topics, hooks, angles, and a publishing roadmap unique to your voice.',
                color: '#5b7fff',
              },
              {
                num: '03',
                icon: '🌐',
                title: 'Multiply',
                desc: 'Native-format content published to every platform. Threads, carousels, shorts — not copy-paste.',
                color: '#a855f7',
              },
            ].map((s, i) => (
              <motion.div className="service-card" key={i} variants={fadeUp}>
                <div className="service-num">{s.num}</div>
                <div className="service-icon" style={{
                  background: `${s.color}12`,
                }}>
                  {s.icon}
                </div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ===== PIPELINE — How It Works ===== */}
      <Section id="pipeline">
        <div className="container">
          <div className="section-header">
            <motion.span className="section-label" variants={fadeUp}>
              <Dna size={14} />
              Pipeline
            </motion.span>
            <motion.h2 className="section-title" variants={fadeUp}>
              Your Content, <span className="gradient-text">Automated</span>
            </motion.h2>
          </div>

          <motion.div className="pipeline-wrap" variants={fadeUp}>
            <div className="pipeline-steps">
              {[
                { icon: Video, label: 'Upload', desc: 'Your video', color: '#ff6d5a' },
                { icon: Sparkles, label: 'AI Engine', desc: 'Spike detection', color: '#5b7fff' },
                { icon: Dna, label: 'DNA Map', desc: 'Topic extraction', color: '#a855f7' },
                { icon: Globe, label: 'Publish', desc: '4+ platforms', color: '#22d3ee' },
              ].map((step, i, arr) => (
                <motion.div key={i} style={{ display: 'contents' }} variants={fadeUp}>
                  <div className="pipeline-step">
                    <div className="pipeline-node" style={{
                      background: `${step.color}15`,
                      color: step.color,
                    }}>
                      <step.icon size={24} />
                    </div>
                    <div className="pipeline-step-label">{step.label}</div>
                    <div className="pipeline-step-desc">{step.desc}</div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="pipeline-arrow">
                      <ChevronRight size={20} />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="cta-title">
              Stop Creating. <span className="shimmer-text">Start Multiplying.</span>
            </h2>
            <p className="cta-desc">
              Join the waitlist — one video becomes an entire content ecosystem.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ padding: '16px 36px', fontSize: 16 }}>
                <Zap size={18} />
                Get Early Access
              </button>
              <button className="btn-secondary">
                <Mail size={16} />
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="navbar-logo-icon" style={{ width: 24, height: 24, borderRadius: 6 }}>
              <Dna size={12} color="white" />
            </div>
            Content DNA OS
          </div>
          <ul className="footer-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#pipeline">Pipeline</a></li>
            <li><a href="mailto:hello@contentdna.io">Contact</a></li>
          </ul>
        </div>
      </footer>
    </>
  )
}
