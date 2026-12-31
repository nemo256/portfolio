/* ExperienceSection.jsx — Living timeline aligned with Raven's resume */
import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import './ExperienceSection.css';

const ITEMS = [
  {
    type: 'work',
    period: '2026',
    role: 'IT On-the-Job Trainee',
    org: 'Singapore Institute of Multidisciplinary Professions',
    desc: 'Hands-on OJT exploring how computer systems work, covering programming, AI coding, and cybersecurity fundamentals. Certificate available for verification upon request.',
  },
  {
    type: 'project',
    period: '2025',
    role: 'Team Leader Programmer',
    org: "Bong D' Barbershop · Appointment System",
    desc: 'School project appointment management system built to handle day-to-day barbershop bookings, serving as Team Leader Programmer. Contract available for verification upon request.',
  },
  {
    type: 'cert',
    period: '2025',
    role: 'Research Seminar',
    org: 'Academic & Career Development',
    desc: 'Completed academic research seminar alongside TESDA National Certificate II in Computer Systems Servicing and AI fundamentals training.',
  },
  {
    type: 'edu',
    period: '2023 — PRESENT',
    role: 'BS Information Technology',
    org: 'Bestlink College of the Philippines · Novaliches, Quezon City',
    desc: 'Major in Information Management — developing technical foundations in software development, databases, computer systems, and business-aligned IT solutions.',
  },
  {
    type: 'edu',
    period: '2019 — 2022',
    role: 'Senior High School · With Honor',
    org: 'Mount Carmel College of Casiguran',
    desc: 'Studied Accountancy, Business, and Management (ABM) and General Academic Strand (GAS) programs and graduated from Senior High School with Honor.',
  },
];

const BADGE_LABEL = {
  work:    'OJT',
  project: 'PROJECT LEAD',
  cert:    'SEMINAR',
  edu:     'EDUCATION',
};

function TimelineItem({ entry }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px -5% 0px' });

  return (
    <motion.div
      ref={ref}
      className={`tl__item tl__item--${entry.type}`}
      initial={{ opacity: 0, x: -34 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -34 }}
      transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="tl__dot-col">
        <motion.div
          className={`tl__dot tl__dot--${entry.type}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        />
      </div>

      <div className="tl__card">
        <div className="tl__card-meta">
          <span className={`tl__badge tl__badge--${entry.type}`}>
            {BADGE_LABEL[entry.type]}
          </span>
          <span className="tl__period">{entry.period}</span>
        </div>
        <h3 className="tl__role">{entry.role}</h3>
        <span className="tl__org">{entry.org}</span>
        <p className="tl__desc">{entry.desc}</p>
      </div>
    </motion.div>
  );
}

function LiveLine({ bodyRef }) {
  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ['start 80%', 'end 25%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <>
      <div className="tl__rail" />
      <motion.div
        className="tl__live-line"
        style={{
          scaleY: smoothProgress,
          originY: 0,
          transformOrigin: 'top',
        }}
      />
    </>
  );
}

export default function ExperienceSection() {
  const bodyRef      = useRef(null);
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <div className="tl-section">
      <motion.div
        ref={headerRef}
        className="tl__header"
        initial={{ opacity: 0, y: 24 }}
        animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="tl__eyebrow">EXPERIENCE &amp; EDUCATION</span>
        <h2 id="experience-heading" className="tl__heading">
          CAREER &amp;<br />
          <span className="tl__heading-accent">
            EDUCATION<span className="tl__dot-accent">.</span>
          </span>
        </h2>
      </motion.div>

      <div className="tl__body" ref={bodyRef}>
        <LiveLine bodyRef={bodyRef} />
        {ITEMS.map((entry, i) => (
          <TimelineItem key={i} entry={entry} />
        ))}
      </div>
    </div>
  );
}
