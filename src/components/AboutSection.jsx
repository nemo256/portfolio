/* AboutSection.jsx — Resume-aligned bio, 3D tilt profile card, and truthful stats */
import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { MapPin, GraduationCap, ShieldCheck, Code2, Github } from 'lucide-react';
import './AboutSection.css';

const STATS = [
  { label: 'CERTIFICATES & SEMINARS', target: 5,  suffix: '' },
  { label: 'FEATURED PROJECTS',       target: 5,  suffix: '' },
  { label: 'GITHUB REPOS',            target: 16, suffix: '' },
];

const PROFILE_ROWS = [
  { icon: MapPin,        label: 'LOCATION',   value: 'Quezon City, Philippines' },
  { icon: GraduationCap, label: 'EDUCATION',  value: 'Bestlink College (2023–Present)' },
  { icon: ShieldCheck,   label: 'CREDENTIAL', value: 'TESDA NC II · CSS' },
  { icon: Code2,         label: 'CORE STACK', value: 'Python · React Native · JS · PostgreSQL' },
  { icon: Github,        label: 'GITHUB',     value: '@graven1101', href: 'https://github.com/graven1101' },
];

function CountUp({ target, suffix, active, reducedMotion }) {
  const [count, setCount] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setCount(target);
      return;
    }
    if (!active) return;
    let start = 0;
    const stepTime = 24;
    const totalSteps = 900 / stepTime;
    const increment = target / totalSteps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [active, target, reducedMotion]);

  return (
    <span className="astat__number">
      {count}{suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};
const fadeUpScale = {
  hidden: { opacity: 0, y: 22, scale: 0.94 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

/* 3D mouse-parallax profile card styled in Midnight Slate + Electric Lime */
function ProfileCard({ reducedMotion }) {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springCfg = { damping: 22, stiffness: 180 };
  const rotateX   = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), springCfg);
  const rotateY   = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), springCfg);
  const glareX    = useTransform(rawX, [-0.5, 0.5], ['0%', '100%']);
  const glareY    = useTransform(rawY, [-0.5, 0.5], ['0%', '100%']);
  const glareBg   = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(var(--accent-rgb), 0.14) 0%, transparent 60%)`
  );

  function onMouseMove(e) {
    if (reducedMotion || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div className="about__card-stack">
      <div className="about__card-back about__card-back--2" aria-hidden="true" />
      <div className="about__card-back about__card-back--1" aria-hidden="true" />

      <motion.div
        ref={cardRef}
        className="about__tilt-card"
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={reducedMotion ? false : { opacity: 0, y: 30, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="about__pcard-status">
          <span className="about__pcard-live">
            <span className="about__pcard-dot" aria-hidden="true" />
            OPEN TO OPPORTUNITIES
          </span>
          <span className="about__pcard-pill">BSIT</span>
        </div>

        <div className="about__pcard-hero">
          <div className="about__pcard-monogram" aria-hidden="true">
            <span>R</span>
            <span className="about__pcard-monogram-accent">G</span>
          </div>
          <div>
            <h3 className="about__pcard-name">Raven Vincent M. Gutierrez</h3>
            <p className="about__pcard-major">Major in Information Management</p>
          </div>
        </div>

        <div className="about__pcard-rows">
          {PROFILE_ROWS.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="about__pcard-row">
              <span className="about__pcard-label">
                <Icon size={13} aria-hidden="true" />
                {label}
              </span>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about__pcard-value about__pcard-link"
                >
                  {value}
                </a>
              ) : (
                <span className="about__pcard-value">{value}</span>
              )}
            </div>
          ))}
        </div>

        {!reducedMotion && (
          <motion.div
            className="about__tilt-glare"
            style={{ background: glareBg }}
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reducedMotion = useReducedMotion();

  return (
    <div className="about">
      <motion.div
        ref={ref}
        className="about__inner"
        initial={reducedMotion ? 'show' : 'hidden'}
        animate={inView || reducedMotion ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <div className="about__top-row">
          <div className="about__left">
            <motion.span className="about__eyebrow" variants={fadeUp}>
              ABOUT ME · QUEZON CITY, PH
            </motion.span>
            <motion.h2 id="about-heading" className="about__heading" variants={fadeUpScale}>
              SYSTEMS &amp;<br />
              <span className="about__heading-accent">
                SOFTWARE<span className="about__dot">.</span>
              </span>
            </motion.h2>
            <motion.p className="about__body" variants={fadeUp}>
              Equipped with foundational knowledge in computer systems servicing, information
              technology, and business management — with a strong willingness to learn, adapt,
              and develop new skills.
            </motion.p>
            <motion.p className="about__body about__body--secondary" variants={fadeUp}>
              A responsible and hardworking BS Information Technology student (Major in
              Information Management) at Bestlink College of the Philippines, seeking
              opportunities to apply technical skills across Python, React Native, JavaScript,
              and PostgreSQL.
            </motion.p>
          </div>

          <ProfileCard reducedMotion={reducedMotion} />
        </div>

        <motion.div className="about__stats" variants={fadeUp}>
          {STATS.map(({ target, suffix, label }) => (
            <div key={label} className="astat">
              <CountUp target={target} suffix={suffix} active={inView} reducedMotion={reducedMotion} />
              <span className="astat__label">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
