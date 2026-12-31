/* SkillsSection.jsx — Aligned with Raven's resume technical & soft skills */
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './SkillsSection.css';

const CATEGORIES = [
  {
    index: '01',
    label: 'LANGUAGES & FRONTEND',
    items: ['JAVASCRIPT (ES6+)', 'TYPESCRIPT', 'PYTHON', 'SQL', 'HTML5 & CSS3', 'REACT', 'REACT NATIVE', 'EXPO ROUTER', 'TAILWIND CSS'],
  },
  {
    index: '02',
    label: 'BACKEND & DATABASES',
    items: ['NODE.JS', 'EXPRESS', 'REST APIS', 'POSTGRESQL', 'NEON DB', 'RELATIONAL SCHEMA DESIGN'],
  },
  {
    index: '03',
    label: 'IT SYSTEMS & TOOLS',
    items: ['COMPUTER SYSTEMS SERVICING (NC II)', 'AZURE AI FUNDAMENTALS', 'CYBERSECURITY BASICS', 'GIT & GITHUB', 'GITHUB ACTIONS', 'VITE & ESLINT', 'VS CODE'],
  },
  {
    index: '04',
    label: 'CORE STRENGTHS',
    items: ['TEAM LEADERSHIP', 'SYSTEM DIAGNOSTICS', 'CRITICAL THINKING', 'TEAM COLLABORATION', 'WCAG 2.2 ACCESSIBILITY'],
  },
];

function SkillPill({ item, index, inView }) {
  return (
    <motion.span
      className="skills__pill"
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.04 }}
      whileHover={{ y: -2 }}
    >
      <span className="skills__pill-inner">{item}</span>
    </motion.span>
  );
}

function Category({ index, label, items, inView, catIdx }) {
  return (
    <motion.div
      className="skills__cat"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: catIdx * 0.08 }}
    >
      <div className="skills__cat-head">
        <span className="skills__cat-index">{index}</span>
        <span className="skills__cat-label">{label}</span>
      </div>
      <div className="skills__cat-pills">
        {items.map((item, i) => (
          <SkillPill key={item} item={item} index={i} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref          = useRef(null);
  const inView       = useInView(ref, { once: true, margin: '-80px' });
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <div className="skills" ref={ref}>
      <motion.div
        className="skills__header"
        ref={headerRef}
        initial={{ opacity: 0, y: 24 }}
        animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="skills__eyebrow">CAPABILITIES</span>
        <h2 id="skills-heading" className="skills__heading">
          SKILLS &amp;{' '}
          <span className="skills__heading-accent">
            STACK<span className="skills__dot">.</span>
          </span>
        </h2>
      </motion.div>

      <div className="skills__grid">
        {CATEGORIES.map((cat, idx) => (
          <Category
            key={cat.label}
            index={cat.index}
            label={cat.label}
            items={cat.items}
            inView={inView}
            catIdx={idx}
          />
        ))}
      </div>
    </div>
  );
}
