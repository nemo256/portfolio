/* GetInTouch.jsx — Direct contact panel with mailto, copy email/phone, call, GitHub & Resume */
import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Mail, Copy, Check, Phone, Github, FileText, MapPin } from 'lucide-react';
import './GetInTouch.css';

const EMAIL      = 'graven1101@gmail.com';
const MAILTO_URL = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio Inquiry')}`;
const PHONE_DISP = '0963-187-7441';
const PHONE_HREF = 'tel:+639631877441';
const GITHUB_URL = 'https://github.com/graven1101';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export default function GetInTouch() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reducedMotion = useReducedMotion();
  const [copiedField, setCopiedField] = useState(null);
  const copyTimerRef = useRef(null);

  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;

  const copyToClipboard = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedField(null), 2200);
  };

  const emailCopied = copiedField === 'email';
  const phoneCopied = copiedField === 'phone';

  return (
    <div className="git-section" ref={ref}>
      <motion.div
        className="git-section__panel"
        initial={reducedMotion ? 'show' : 'hidden'}
        animate={inView || reducedMotion ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.span className="git-section__eyebrow" variants={fadeUp}>
          OPEN FOR OPPORTUNITIES · QUEZON CITY, PH
        </motion.span>

        <motion.h2 id="contact-heading" className="git-section__heading" variants={fadeUp}>
          GET IN{' '}
          <span className="git-section__heading-accent">
            TOUCH<span className="git-section__dot">.</span>
          </span>
        </motion.h2>

        <motion.p className="git-section__subtitle" variants={fadeUp}>
          Interested in working together or have an IT internship, junior developer role, or
          project opportunity? Reach out directly via email, phone, resume, or GitHub.
        </motion.p>

        <motion.div className="git-section__buttons" variants={fadeUp}>
          <motion.button
            type="button"
            onClick={() => copyToClipboard(EMAIL, 'email')}
            className={`git-btn${emailCopied ? ' git-btn--copied' : ''}`}
            aria-label={emailCopied ? 'Email address copied to clipboard' : `Copy email address ${EMAIL}`}
            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          >
            <span className="git-btn__icon">
              {emailCopied ? (
                <Check size={18} strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <Copy size={18} strokeWidth={2.2} aria-hidden="true" />
              )}
            </span>
            <span className="git-btn__label">{emailCopied ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
          </motion.button>

          <motion.a
            href={MAILTO_URL}
            className="git-btn git-btn--primary"
            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          >
            <span className="git-btn__icon">
              <Mail size={18} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="git-btn__label">EMAIL ME</span>
          </motion.a>

          <motion.a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="git-btn"
            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          >
            <span className="git-btn__icon">
              <Github size={18} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="git-btn__label">GITHUB</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={() => copyToClipboard(PHONE_DISP, 'phone')}
            className={`git-btn${phoneCopied ? ' git-btn--copied' : ''}`}
            aria-label={phoneCopied ? 'Phone number copied to clipboard' : `Copy phone number ${PHONE_DISP}`}
            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          >
            <span className="git-btn__icon">
              {phoneCopied ? (
                <Check size={18} strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <Copy size={18} strokeWidth={2.2} aria-hidden="true" />
              )}
            </span>
            <span className="git-btn__label">{phoneCopied ? 'NUMBER COPIED' : 'COPY NUMBER'}</span>
          </motion.button>

          <motion.a
            href={PHONE_HREF}
            className="git-btn git-btn--primary"
            aria-label={`Call ${PHONE_DISP}`}
            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          >
            <span className="git-btn__icon">
              <Phone size={18} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="git-btn__label">{PHONE_DISP}</span>
          </motion.a>

          <motion.a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="git-btn"
            whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          >
            <span className="git-btn__icon">
              <FileText size={18} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="git-btn__label">RESUME PDF</span>
          </motion.a>
        </motion.div>

        <span className="sr-only" aria-live="polite">
          {emailCopied
            ? `${EMAIL} copied to clipboard.`
            : phoneCopied
              ? `${PHONE_DISP} copied to clipboard.`
              : ''}
        </span>

        <motion.div className="git-section__meta" variants={fadeUp}>
          <span><Mail size={13} aria-hidden="true" /> {EMAIL}</span>
          <span><Phone size={13} aria-hidden="true" /> {PHONE_DISP}</span>
          <span><MapPin size={13} aria-hidden="true" /> Quezon City, Philippines</span>
          <span><Github size={13} aria-hidden="true" /> github.com/graven1101</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
