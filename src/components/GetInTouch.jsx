/* GetInTouch.jsx — Raven's direct contact details & Midnight Slate focal panel */
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Github, MapPin } from 'lucide-react';
import './GetInTouch.css';

const EMAIL      = 'graven1101@gmail.com';
const GMAIL_URL  = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;
const PHONE_DISP = '0963-187-7441';
const PHONE_HREF = 'tel:+639631877441';
const GITHUB_URL = 'https://github.com/graven1101-ship-it';

const BUTTONS = [
  {
    label: 'EMAIL ME',
    href: GMAIL_URL,
    external: true,
    primary: true,
    icon: <Mail size={18} strokeWidth={2.2} aria-hidden="true" />,
  },
  {
    label: PHONE_DISP,
    href: PHONE_HREF,
    primary: false,
    icon: <Phone size={18} strokeWidth={2.2} aria-hidden="true" />,
  },
  {
    label: 'GITHUB',
    href: GITHUB_URL,
    external: true,
    primary: false,
    icon: <Github size={18} strokeWidth={2.2} aria-hidden="true" />,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export default function GetInTouch() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div className="git-section" ref={ref}>
      <motion.div
        className="git-section__panel"
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.span className="git-section__eyebrow" variants={fadeUp}>
          OPEN FOR OPPORTUNITIES · QUEZON CITY, PH
        </motion.span>

        <motion.h2 className="git-section__heading" variants={fadeUp}>
          GET IN{' '}
          <span className="git-section__heading-accent">
            TOUCH<span className="git-section__dot">.</span>
          </span>
        </motion.h2>

        <motion.p className="git-section__subtitle" variants={fadeUp}>
          Interested in working together or have an IT internship, junior developer role, or
          project opportunity? Feel free to reach out directly via email, phone, or GitHub.
        </motion.p>

        <motion.div className="git-section__buttons" variants={fadeUp}>
          {BUTTONS.map(({ label, href, external, primary, icon }) => (
            <motion.a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className={`git-btn${primary ? ' git-btn--primary' : ''}`}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="git-btn__icon">{icon}</span>
              <span className="git-btn__label">{label}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div className="git-section__meta" variants={fadeUp}>
          <span><Mail size={13} aria-hidden="true" /> {EMAIL}</span>
          <span><Phone size={13} aria-hidden="true" /> {PHONE_DISP}</span>
          <span><MapPin size={13} aria-hidden="true" /> Brgy. San Bartolome, Novaliches, Quezon City</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
