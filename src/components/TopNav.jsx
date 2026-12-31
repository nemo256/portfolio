/* TopNav.jsx */
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TextScramble } from './ui/text-scramble.jsx';
import { useTheme } from '../hooks/useTheme.js';
import './TopNav.css';

const MOBILE_QUERY = '(max-width: 780px)';

const NAV_LINKS = [
  { label: 'HOME',         href: '#home' },
  { label: 'ABOUT',        href: '#about' },
  { label: 'CERTIFICATES', href: '#certificate' },
  { label: 'PROJECTS',     href: '#projects' },
  { label: 'EXPERIENCE',   href: '#experience' },
  { label: 'SKILLS',       href: '#skills' },
  { label: 'CONTACT',      href: '#contact' },
];

function DocIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Tubelight pill nav (valid HTML5: hover pill is sibling of <ul>, not child) ── */
function TubelightLinks({ activeTab, onNav }) {
  const wrapRef = useRef(null);
  const [hov, setHov] = useState({ left: 0, width: 0, opacity: 0 });

  const onEnter = (e) => {
    if (!wrapRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const wr   = wrapRef.current.getBoundingClientRect();
    setHov({ left: rect.left - wr.left, width: rect.width, opacity: 1 });
  };
  const onLeave = () => setHov(h => ({ ...h, opacity: 0 }));

  return (
    <div className="topnav__links-wrap" ref={wrapRef} onMouseLeave={onLeave}>
      <div className="topnav__links-hover" style={hov} aria-hidden="true" />
      <ul className="topnav__links">
        {NAV_LINKS.map(({ label, href }) => {
          const active = activeTab === label;
          return (
            <li key={label} onMouseEnter={onEnter}>
              <a
                href={href}
                aria-current={active ? 'location' : undefined}
                className={`topnav__link${active ? ' topnav__link--active' : ''}`}
                onClick={e => onNav(e, href, label)}
              >
                {label}
                {active && (
                  <motion.div
                    layoutId="tubelight"
                    className="topnav__tubelight"
                    aria-hidden="true"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                  >
                    <div className="topnav__tube-bar" />
                    <div className="topnav__tube-halo topnav__tube-halo--wide" />
                    <div className="topnav__tube-halo topnav__tube-halo--mid" />
                    <div className="topnav__tube-halo topnav__tube-halo--tight" />
                  </motion.div>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Logo: RG default → RAVEN VINCENT GUTIERREZ on hover with TextScramble ── */
function LogoExpand({ onClick, isMobile, reducedMotion }) {
  const [hovered, setHovered] = useState(false);
  const [scrambleTrigger, setScrambleTrigger] = useState(false);

  const handleEnter = () => {
    if (isMobile || reducedMotion) return;
    setHovered(true);
    setScrambleTrigger(true);
  };
  const handleLeave = () => {
    if (isMobile || reducedMotion) return;
    setHovered(false);
    setScrambleTrigger(false);
  };

  return (
    <div
      className="topnav__logo-hitzone"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <a
        href="#home"
        className="topnav__logo-anchor"
        aria-label="Raven Vincent Gutierrez — Back to top"
        onClick={onClick}
      >
        <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'baseline' }}>
          {/* R — always visible */}
          <TextScramble
            as="span"
            className="topnav__logo-r"
            trigger={scrambleTrigger}
            speed={0.03}
            duration={0.5}
            onScrambleComplete={() => setScrambleTrigger(false)}
          >
            R
          </TextScramble>

          {/* AVEN — slides in on hover */}
          <span className="topnav__logo-overflow">
            <AnimatePresence>
              {hovered && (
                <motion.span key="aven" className="topnav__logo-first-rest"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
                  <motion.span style={{ display: 'inline-block' }}
                    initial={{ x: -14, skewX: -8 }}
                    animate={{ x: 0, skewX: 0 }}
                    exit={{ x: -14, skewX: -8 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}>
                    <TextScramble
                      as="span"
                      trigger={scrambleTrigger}
                      speed={0.025}
                      duration={0.55}
                    >
                      AVEN
                    </TextScramble>
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>

          {/* VINCENT — slides in before the surname */}
          <AnimatePresence>
            {hovered && (
              <motion.span
                key="vincent"
                style={{ display: 'inline-flex', flexShrink: 0, overflow: 'hidden' }}
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1], delay: 0.04 }}
              >
                <motion.span
                  style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
                  initial={{ x: -14, skewX: -8 }}
                  animate={{ x: 0, skewX: 0 }}
                  exit={{ x: -14, skewX: -8 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1], delay: 0.04 }}
                >
                  <TextScramble
                    as="span"
                    trigger={scrambleTrigger}
                    speed={0.025}
                    duration={0.55}
                  >
                    &nbsp;VINCENT&nbsp;
                  </TextScramble>
                </motion.span>
              </motion.span>
            )}
          </AnimatePresence>

          {/* G — always visible */}
          <TextScramble
            as="span"
            className="topnav__logo-g"
            trigger={scrambleTrigger}
            speed={0.03}
            duration={0.5}
          >
            G
          </TextScramble>

          {/* UTIERREZ — slides in on hover */}
          <span className="topnav__logo-overflow">
            <AnimatePresence>
              {hovered && (
                <motion.span key="utierrez" className="topnav__logo-last-rest"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}>
                  <motion.span style={{ display: 'inline-block' }}
                    initial={{ x: -14, skewX: -8 }}
                    animate={{ x: 0, skewX: 0 }}
                    exit={{ x: -14, skewX: -8 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}>
                    <TextScramble
                      as="span"
                      trigger={scrambleTrigger}
                      speed={0.025}
                      duration={0.55}
                    >
                      UTIERREZ
                    </TextScramble>
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </span>
      </a>
    </div>
  );
}

/* ── Sun / Moon SVG icons ── */
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2.2"/>
      <line x1="12" y1="2" x2="12" y2="4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="12" y1="20" x2="12" y2="22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="2" y1="12" x2="4" y2="12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="20" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ThemeToggle({ drawer = false }) {
  const { dark, toggle } = useTheme();
  if (drawer) {
    return (
      <button
        type="button"
        className="topnav__theme-btn--drawer"
        onClick={toggle}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? <MoonIcon /> : <SunIcon />}
        <span>{dark ? 'DARK MODE' : 'LIGHT MODE'}</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      className="topnav__theme-btn"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {dark ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

/* ── Resume: always readable on desktop, accessible icon link on mobile ── */
function ResumeButton({ isMobile }) {
  const url = `${import.meta.env.BASE_URL}cv.pdf`;
  if (isMobile) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="topnav__cv-icon-only"
        aria-label="Open Resume PDF"
        title="Open Resume PDF"
      >
        <DocIcon size={22} />
      </a>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="topnav__cv-btn"
      aria-label="Open Resume PDF in a new tab"
    >
      <DocIcon size={15} />
      <span className="topnav__cv-label">RESUME</span>
    </a>
  );
}

export default function TopNav() {
  const reducedMotion = useReducedMotion();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [isMobile,  setIsMobile]  = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  const [activeTab, setActiveTab] = useState('HOME');
  const [navHeight, setNavHeight] = useState(58);
  const headerRef = useRef(null);
  const burgerRef = useRef(null);
  const navLock = useRef(false);
  const navLockTimer = useRef(null);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', s, { passive: true });
    return () => window.removeEventListener('scroll', s);
  }, []);

  // Keep React breakpoint strictly synced with CSS @media (max-width: 780px)
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => {
      setIsMobile(e.matches);
      if (!e.matches) setMenuOpen(false);
    };
    setIsMobile(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Measure actual header height so drawer always starts directly below it
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const ro = new ResizeObserver(() => {
      setNavHeight(header.getBoundingClientRect().height);
    });
    ro.observe(header);
    setNavHeight(header.getBoundingClientRect().height);
    return () => ro.disconnect();
  }, []);

  // Track which section is in view and update the active tab
  useEffect(() => {
    const sectionMap = {
      home:        'HOME',
      about:       'ABOUT',
      certificate: 'CERTIFICATES',
      projects:    'PROJECTS',
      experience:  'EXPERIENCE',
      skills:      'SKILLS',
      contact:     'CONTACT',
    };

    const observers = [];

    Object.entries(sectionMap).forEach(([id, label]) => {
      const el = document.querySelector(`#${id}`);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !navLock.current) setActiveTab(label);
        },
        { threshold: 0, rootMargin: '-40% 0px -55% 0px' }
      );

      obs.observe(el);
      observers.push(obs);
    });

    const onScroll = () => {
      if (!navLock.current && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveTab('CONTACT');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observers.forEach(o => o.disconnect());
      window.removeEventListener('scroll', onScroll);
      clearTimeout(navLockTimer.current);
    };
  }, []);

  // Lock body scroll and support Escape key while mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const go = (e, href, label) => {
    e.preventDefault();
    setMenuOpen(false);
    if (label) setActiveTab(label);
    navLock.current = true;
    clearTimeout(navLockTimer.current);
    const release = () => {
      navLock.current = false;
      clearTimeout(navLockTimer.current);
      window.removeEventListener('scrollend', release);
    };
    setTimeout(() => {
      window.addEventListener('scrollend', release);
      navLockTimer.current = setTimeout(release, 1500);
      document.querySelector(href)?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }, 50);
  };

  return (
    <>
      <header ref={headerRef} className={`topnav${scrolled ? ' topnav--scrolled' : ''}`}>
        <div className="topnav__slot-left">
          {isMobile
            ? <ResumeButton isMobile={true} />
            : <LogoExpand onClick={e => go(e, '#home', 'HOME')} isMobile={false} reducedMotion={reducedMotion} />
          }
        </div>
        <div className="topnav__slot-center">
          {isMobile
            ? <LogoExpand onClick={e => go(e, '#home', 'HOME')} isMobile={true} reducedMotion={reducedMotion} />
            : (
              <nav aria-label="Primary navigation">
                <TubelightLinks activeTab={activeTab} onNav={go} />
              </nav>
            )
          }
        </div>
        <div className="topnav__slot-right">
          {isMobile
            ? (
              <button
                ref={burgerRef}
                type="button"
                className={`topnav__burger${menuOpen ? ' topnav__burger--open' : ''}`}
                onClick={() => setMenuOpen(v => !v)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
              >
                <span className="topnav__burger-bar" aria-hidden="true" />
                <span className="topnav__burger-bar" aria-hidden="true" />
                <span className="topnav__burger-bar" aria-hidden="true" />
              </button>
            )
            : (
              <div className="topnav__right-group">
                <ThemeToggle />
                <ResumeButton isMobile={false} />
              </div>
            )
          }
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="drawer"
            style={{ top: navHeight }}
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="drawer__nav" aria-label="Mobile navigation">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-current={activeTab === label ? 'location' : undefined}
                  className={`drawer__link${activeTab === label ? ' drawer__link--active' : ''}`}
                  onClick={e => go(e, href, label)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  {label}
                </motion.a>
              ))}
              <div className="drawer__separator" aria-hidden="true" />
              <motion.div
                className="drawer__theme-row"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + NAV_LINKS.length * 0.05, duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              >
                <ThemeToggle drawer />
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
