import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Sparkles } from 'lucide-react'

const navItems = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Approach', '#approach'],
  ['Contact', '#contact'],
]

const SCRAMBLE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789!<>-_'

function randomisedText(value, resolvedCount) {
  return [...value].map((character, index) => {
    if (character === ' ' || character === '\n' || index < resolvedCount) return character
    return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
  }).join('')
}

function ScrambleText({ text, className = '' }) {
  const elementRef = useRef(null)
  const [displayText, setDisplayText] = useState(() => randomisedText(text, 0))

  useEffect(() => {
    const element = elementRef.current
    if (!element) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      setDisplayText(text)
      return undefined
    }

    setDisplayText(randomisedText(text, 0))

    let intervalId
    let observer
    let started = false

    const begin = () => {
      if (started) return
      started = true
      let resolved = 0
      const step = Math.max(1, Math.ceil(text.length / 22))
      intervalId = window.setInterval(() => {
        resolved = Math.min(text.length, resolved + step)
        setDisplayText(randomisedText(text, resolved))
        if (resolved >= text.length) {
          window.clearInterval(intervalId)
          setDisplayText(text)
        }
      }, 55)
    }

    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        begin()
        observer.disconnect()
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -36px 0px' })
    observer.observe(element)

    return () => {
      observer?.disconnect()
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [text])

  return (
    <span className={`scramble-wrap ${className}`} ref={elementRef}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  )
}

function TypewriterIntro() {
  const phrase = '“Hey, I am Aayan.”'
  const [visibleText, setVisibleText] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleText(phrase)
      return undefined
    }

    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisibleText(phrase.slice(0, index))

      if (index >= phrase.length) window.clearInterval(timer)
    }, 90)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <h1 className="hero-title" id="hero-heading">
      <span className="typewriter-text" aria-hidden="true">
        {visibleText}
      </span>
      <span className="sr-only">{phrase}</span>
    </h1>
  )
}

function DriftSwitch({ theme, onToggleTheme }) {
  const [drifting, setDrifting] = useState(false)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), [])

  const activate = () => {
    if (drifting) return
    setDrifting(true)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      onToggleTheme()
      setDrifting(false)
      return
    }
    timers.current.push(window.setTimeout(onToggleTheme, 260))
    timers.current.push(window.setTimeout(() => setDrifting(false), 920))
  }

  return (
    <button
      className={`drift-switch ${drifting ? 'is-drifting' : ''}`}
      type="button"
      onClick={activate}
      disabled={drifting}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-pressed={theme === 'light'}
      title={`Drift into ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <span className="drift-smoke smoke-one" />
      <span className="drift-smoke smoke-two" />
      <span className="drift-smoke smoke-three" />
      <svg className="drift-tyre" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" className="tyre-outer" />
        <circle cx="24" cy="24" r="15.5" className="tyre-sidewall" />
        <circle cx="24" cy="24" r="10.5" className="tyre-rim" />
        <circle cx="24" cy="24" r="4" className="tyre-hub" />
        <g className="tyre-tread">
          <path d="M21 3.5 23 9 M27 3.5 25 9 M4.8 17.5 10 19.5 M3.5 24 9 24 M4.8 30.5 10 28.5 M21 44.5 23 39 M27 44.5 25 39 M43.2 17.5 38 19.5 M44.5 24 39 24 M43.2 30.5 38 28.5" />
        </g>
      </svg>
      <span className="drift-caption">{theme === 'dark' ? 'DAY SHIFT' : 'NIGHT SHIFT'}</span>
    </button>
  )
}

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Aayan-Dev home">
        <span className="wordmark-mark">A.</span>
        <span>AAYAN-DEV</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav id="primary-navigation" className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <a key={label} href={href} onClick={closeMenu}>{label}</a>
        ))}
        <DriftSwitch theme={theme} onToggleTheme={onToggleTheme} />
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  )
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="label-line" />
      <span>{children}</span>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="top" aria-labelledby="hero-heading">
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-content">
        <div className="eyebrow"><span className="status-dot" /> WEB DEVELOPER · AAYAN-DEV</div>
        <TypewriterIntro />
        <p className="hero-tagline">I turn thoughtful ideas into digital experiences.</p>
        <p className="hero-copy">
          I create considered websites and digital experiences, combining clear design,
          purposeful interaction and modern web technology.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#work">Explore my work <ArrowUpRight size={17} /></a>
          <a className="text-link" href="#contact">Get in touch <ArrowRight size={16} /></a>
        </div>
      </div>
      <div className="hero-bottom">
        <span>DESIGN-MINDED DEVELOPMENT</span>
        <a href="#about" aria-label="Scroll to about section"><ArrowDown size={17} /></a>
        <span>BASED IN PAKISTAN</span>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="content-section section-shell reveal" id="about" aria-labelledby="about-heading">
      <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
      <div className="about-grid">
        <h2 id="about-heading"><ScrambleText text="Making the web" /><br /><span><ScrambleText text="feel a little more" /></span><br />human.</h2>
        <div className="about-copy">
          <p className="large-copy">
            I'm Aayan — a web developer drawn to the space where thoughtful design
            meets useful technology.
          </p>
          <p>
            I enjoy turning ideas into clear, engaging experiences. I care about the
            details people notice, the details they don't, and how everything works
            together across devices.
          </p>
          <p>
            This portfolio is a work in progress, just like the craft itself. I'm
            here to keep learning, building and making better things.
          </p>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="content-section section-shell reveal" id="work" aria-labelledby="work-heading">
      <SectionLabel number="02">SELECTED WORK</SectionLabel>
      <div className="section-heading-row">
        <h2 id="work-heading"><ScrambleText text="Ideas into" /><br /><span><ScrambleText text="experiences." /></span></h2>
        <p>A considered collection of things I've built.<br />More projects will appear here as they take shape.</p>
      </div>

      <article className="work-feature" aria-label="Aayan-Dev portfolio project">
        <div className="work-art" aria-hidden="true">
          <div className="art-window">
            <div className="window-bar"><i /><i /><i /><span>AAYAN-DEV · PORTFOLIO</span></div>
            <div className="art-center">
              <span className="art-kicker">A DIGITAL EXPERIENCE</span>
              <strong>Made to<br /><em>matter.</em></strong>
              <div className="art-pill">Personal portfolio <ArrowUpRight size={13} /></div>
            </div>
            <div className="art-index">PROJECT / 001</div>
          </div>
        </div>
        <div className="work-caption">
          <div>
            <span className="project-type">PERSONAL PROJECT · IN PROGRESS</span>
            <h3>A place for ideas to take shape.</h3>
            <p>The first project: building this portfolio with care, from the first line of code to the final interaction.</p>
          </div>
          <span className="project-number">01 / 01</span>
        </div>
      </article>
      <p className="honesty-note"><Sparkles size={15} /> New work will be added here as real projects are completed.</p>
    </section>
  )
}

function Approach() {
  const principles = [
    ['01', 'Clarity first', 'Good digital experiences should feel intuitive, not complicated.'],
    ['02', 'Details matter', 'Spacing, motion, typography and small interactions all add up.'],
    ['03', 'Built to work', 'A beautiful interface should also be fast, responsive and accessible.'],
  ]

  return (
    <section className="content-section section-shell reveal" id="approach" aria-labelledby="approach-heading">
      <SectionLabel number="03">HOW I THINK</SectionLabel>
      <div className="section-heading-row approach-heading">
        <h2 id="approach-heading"><ScrambleText text="Simple in feel." /><br /><span><ScrambleText text="Thoughtful underneath." /></span></h2>
        <p>My approach to building for the web.</p>
      </div>
      <div className="principle-list">
        {principles.map(([number, title, description]) => (
          <article className="principle" key={number}>
            <span className="principle-number">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUpRight className="principle-arrow" size={19} aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)
  const email = 'aayanbaber69@gmail.com'

  useEffect(() => () => {
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="contact-section section-shell reveal" id="contact" aria-labelledby="contact-heading">
      <SectionLabel number="04">HAVE SOMETHING IN MIND?</SectionLabel>
      <div className="contact-inner">
        <p className="contact-eyebrow">THE NEXT GOOD THING STARTS WITH AN IDEA.</p>
        <h2 id="contact-heading">Let's make<br /><span><ScrambleText text="it happen." /></span></h2>
        <p className="contact-copy">Have an idea, a question, or a project you'd like to discuss? I'd be glad to hear about it.</p>
        <div className="contact-actions">
          <a className="contact-email" href={`mailto:${email}`}>
            {email} <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            className="copy-email-btn"
            onClick={handleCopyEmail}
            aria-label="Copy email address to clipboard"
          >
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        <p className="contact-response" role="status" aria-live="polite">
          {copied ? 'Email address copied to clipboard.' : 'The easiest way to reach me is by email.'}
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">A.</span><span>AAYAN-DEV</span></a>
      <span>Designed & built with intention.</span>
      <a href="#top" className="back-top">BACK TO TOP ↑</a>
      <span className="copyright">© {new Date().getFullYear()} AAYAN BABER</span>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          activeObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#09090b' : '#ffffff')
  }, [theme])

  return (
    <div className={`app-shell theme-${theme}`}>
      <Header theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <About />
        <Work />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
