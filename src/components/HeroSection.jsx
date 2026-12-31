/* HeroSection.jsx */
import avatarRg from '../assets/avatar-rg.svg';
import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TextScramble } from './ui/text-scramble.jsx';
import AvatarBeam from './AvatarBeam.jsx';
import { useTheme } from './ThemeContext.jsx';
import './HeroSection.css';

const PREFIX       = 'I BUILD ';
const WORDS        = ['MOBILE & WEB APPS', 'POSTGRESQL SYSTEMS', 'CLEAN IT SOLUTIONS'];
const TYPE_SPEED   = 58;
const DELETE_SPEED = 32;
const PAUSE_FULL   = 1800;
const PAUSE_EMPTY  = 450;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.68, ease: [0.16, 1, 0.3, 1] } },
};

/* Diamond star */
function StarDot({ style }) {
  return (
    <span className="hero__star" style={style}>
      <svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <polygon points="5,0 6.5,3.5 10,5 6.5,6.5 5,10 3.5,6.5 0,5 3.5,3.5" fill="currentColor" />
      </svg>
    </span>
  );
}

const STARS = [
  { top: '-14px', left: '6%',    size: 7, delay: 0,    dur: 2.8 },
  { top: '-6px',  left: '28%',   size: 4, delay: 0.55, dur: 2.2 },
  { top: '-16px', left: '58%',   size: 9, delay: 1.1,  dur: 3.1 },
  { top: '8px',   left: '88%',   size: 5, delay: 0.3,  dur: 2.5 },
  { top: '55%',   left: '-14px', size: 6, delay: 0.75, dur: 2.9 },
  { top: '70%',   left: '96%',   size: 4, delay: 1.4,  dur: 2.3 },
  { top: '108%',  left: '18%',   size: 5, delay: 0.2,  dur: 2.7 },
  { top: '105%',  left: '72%',   size: 7, delay: 0.9,  dur: 3.0 },
];

function FirstName() {
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTrigger(true), 280);
    return () => clearTimeout(t);
  }, []);

  return (
    <span className="hero__first-wrap">
      {STARS.map((s, i) => (
        <StarDot
          key={i}
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
      <TextScramble
        as="span"
        className="hero__first-text"
        trigger={trigger}
        initialScramble
        speed={0.04}
        duration={0.8}
        characterSet="ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*"
        onScrambleComplete={() => setTrigger(false)}
      >
        RAVEN
      </TextScramble>
    </span>
  );
}

function LastName() {
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTrigger(true), 380);
    return () => clearTimeout(t);
  }, []);

  return (
    <TextScramble
      as="span"
      className="hero__last-text"
      trigger={trigger}
      initialScramble
      speed={0.04}
      duration={0.95}
      characterSet="ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*"
      onScrambleComplete={() => setTrigger(false)}
    >
      VINCENT GUTIERREZ
    </TextScramble>
  );
}

function TypingText() {
  const [display, setDisplay] = useState('');
  const wordIdxRef = useRef(0);
  const charIdxRef = useRef(0);
  const timerRef   = useRef(null);

  useEffect(() => {
    const startDelay = setTimeout(() => schedule('typing'), 800);
    return () => {
      clearTimeout(startDelay);
      clearTimeout(timerRef.current);
    };
  }, []);

  function schedule(nextPhase) {
    const word = WORDS[wordIdxRef.current];
    if (nextPhase === 'typing') {
      const tick = () => {
        charIdxRef.current++;
        setDisplay(word.slice(0, charIdxRef.current));
        if (charIdxRef.current < word.length) timerRef.current = setTimeout(tick, TYPE_SPEED);
        else timerRef.current = setTimeout(() => schedule('deleting'), PAUSE_FULL);
      };
      timerRef.current = setTimeout(tick, TYPE_SPEED);
    }
    if (nextPhase === 'deleting') {
      const tick = () => {
        charIdxRef.current--;
        setDisplay(word.slice(0, charIdxRef.current));
        if (charIdxRef.current > 0) timerRef.current = setTimeout(tick, DELETE_SPEED);
        else {
          wordIdxRef.current = (wordIdxRef.current + 1) % WORDS.length;
          timerRef.current = setTimeout(() => schedule('typing'), PAUSE_EMPTY);
        }
      };
      timerRef.current = setTimeout(tick, DELETE_SPEED);
    }
  }

  return (
    <span className="hero__typed">
      <span className="hero__typed-prefix">{PREFIX}</span>
      <span className="hero__typed-accent">{display}</span>
      <span className="hero__cursor">|</span>
    </span>
  );
}

export default function HeroSection() {
  const ref     = useRef(null);
  const ringRef = useRef(null);
  const inView  = useInView(ref, { margin: '-10% 0px -10% 0px' });
  const { dark } = useTheme();
  const [beamActive, setBeamActive] = useState(false);

  const handleScrollTo = (e, selector) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="hero" ref={ref}>
      <motion.div
        className="hero__content"
        variants={container}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        <motion.p className="hero__eyebrow" variants={item}>
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          BSIT STUDENT &amp; DEVELOPER · QUEZON CITY, PH
        </motion.p>

        {/* RG Brand Monogram Emblem */}
        <motion.div
          className="hero__avatar"
          variants={item}
          whileHover="hover"
          whileTap="hover"
          onHoverStart={() => setBeamActive(true)}
          onHoverEnd={() => setBeamActive(false)}
          onTapStart={() => setBeamActive(true)}
          onTap={() => setTimeout(() => setBeamActive(false), 1000)}
        >
          <div className="hero__avatar-beam-wrap">
            <motion.div
              className="hero__avatar-ring-motion"
              variants={{ hover: { scale: 1.05 } }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="hero__avatar-ring" ref={ringRef}>
                <motion.img
                  src={avatarRg}
                  alt="Raven Vincent M. Gutierrez"
                  className="hero__avatar-img"
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
            <AvatarBeam active={beamActive} dark={dark} ringRef={ringRef} />
          </div>
        </motion.div>

        {/* Main title */}
        <motion.h1 className="hero__title" variants={item}>
          HI, MY NAME IS <br />
          <span className="hero__title-name">
            <FirstName /> <LastName />
          </span>
        </motion.h1>

        {/* Typing subtitle */}
        <motion.p className="hero__subtitle" variants={item}>
          <TypingText />
        </motion.p>

        {/* CTA */}
        <motion.div className="hero__cta-wrap" variants={item}>
          <motion.a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="hero__cta"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            LET&apos;S TALK
          </motion.a>
          <motion.a
            href="#projects"
            onClick={(e) => handleScrollTo(e, '#projects')}
            className="hero__secondary-cta"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            EXPLORE WORK <span aria-hidden="true">↘</span>
          </motion.a>
        </motion.div>

        <motion.p className="hero__availability" variants={item}>
          Open to IT internships, junior developer roles, and collaborative projects.
        </motion.p>
      </motion.div>
    </div>
  );
}
