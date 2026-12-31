/* ProjectsSection.jsx */
import { useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, useInView, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { projects } from '../data/projects.js';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog.js';
import { BorderBeam } from './ui/border-beam.jsx';
import './ProjectsSection.css';

const PAGE_SIZE = 3;

function ActionPill({ href, icon: Icon, label, onClick, isButton, reducedMotion }) {
  const inner = (
    <span className="proj__icon-btn">
      <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
      <span className="proj__icon-btn-label">{label}</span>
    </span>
  );

  if (isButton) {
    return (
      <motion.button
        type="button"
        className="proj__icon-btn-wrap"
        onClick={onClick}
        whileHover={reducedMotion ? undefined : { y: -2 }}
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      >
        {inner}
      </motion.button>
    );
  }
  if (!href) return null;
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="proj__icon-btn-wrap"
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
    >
      {inner}
    </motion.a>
  );
}

function GalleryOverlay({ project, onClose }) {
  const [current, setCurrent] = useState(0);
  const imgs = project.images;
  const prev = useCallback(() => setCurrent((i) => (i - 1 + imgs.length) % imgs.length), [imgs.length]);
  const next = useCallback(() => setCurrent((i) => (i + 1) % imgs.length), [imgs.length]);

  const handleExtraKeys = useCallback(
    (e) => {
      if (imgs.length <= 1) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    },
    [imgs.length, prev, next]
  );

  const dialogRef = useAccessibleDialog(onClose, handleExtraKeys);

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      className="gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-dialog-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="gallery-backdrop" onClick={onClose} aria-hidden="true" />

      <motion.div
        className="gallery-modal"
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 16 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="gallery-header">
          <div>
            <span className="gallery-category">{project.category}</span>
            <h3 id="gallery-dialog-title" className="gallery-title">{project.title}</h3>
          </div>
          <button type="button" className="gallery-close" onClick={onClose} aria-label="Close project preview gallery">
            ✕
          </button>
        </div>

        <div className="gallery-img-wrap">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={imgs[current]}
              alt={`${project.title} preview ${current + 1} of ${imgs.length}`}
              width={1600}
              height={900}
              decoding="async"
              className="gallery-img"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            />
          </AnimatePresence>

          {imgs.length > 1 && (
            <>
              <button type="button" className="gallery-arrow gallery-arrow--left" onClick={prev} aria-label="Previous preview image">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="gallery-arrow gallery-arrow--right" onClick={next} aria-label="Next preview image">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}

          <div className="gallery-img-counter" aria-live="polite">
            {current + 1} / {imgs.length}
          </div>
        </div>

        {imgs.length > 1 && (
          <div className="gallery-thumbs">
            {imgs.map((src, i) => (
              <button
                key={i}
                type="button"
                className={`gallery-thumb${i === current ? ' gallery-thumb--active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`View screenshot ${i + 1}`}
                aria-pressed={i === current}
              >
                <img src={src} alt="" width={160} height={90} decoding="async" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index, reducedMotion }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-6% 0px -6% 0px' });

  const beamColors = [
    { from: 'rgba(168,255,90,0.88)', to: 'rgba(168,255,90,0)' },
    { from: 'rgba(122,198,255,0.82)', to: 'rgba(122,198,255,0)' },
  ];
  const beam = beamColors[index % beamColors.length];

  return (
    <>
      <motion.article
        ref={ref}
        className="proj__card"
        initial={reducedMotion ? false : { opacity: 0, y: 40 }}
        animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          type="button"
          className="proj__card-img-wrap"
          onClick={() => setGalleryOpen(true)}
          aria-label={`Inspect ${project.title} preview screens`}
        >
          <motion.img
            src={project.images[0]}
            alt={`${project.title} preview`}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="proj__card-img"
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="proj__card-overlay" aria-hidden="true" />
          <div className="proj__card-hint" aria-hidden="true">
            <LayoutGrid size={12} aria-hidden="true" />
            <span>{project.images.length} {project.images.length === 1 ? 'SHOT' : 'SHOTS'}</span>
          </div>
          {!reducedMotion && (
            <BorderBeam
              size={240}
              duration={7 + index * 1.1}
              colorFrom={beam.from}
              colorTo={beam.to}
              borderWidth={1.5}
              delay={index * 1.4}
            />
          )}
        </button>

        <div className="proj__card-body">
          <span className="proj__card-category">{project.category}</span>
          <h3 className="proj__card-title">{project.title}</h3>
          <p className="proj__card-desc">{project.description}</p>

          <div className="proj__card-tags">
            {project.tags.map((t) => (
              <span key={t} className="proj__tag">
                {t}
              </span>
            ))}
          </div>

          <div className="proj__card-links">
            <ActionPill href={project.demo} icon={ExternalLink} label="LIVE DEMO" reducedMotion={reducedMotion} />
            <ActionPill href={project.github} icon={Github} label="VIEW CODE" reducedMotion={reducedMotion} />
            <ActionPill
              isButton
              icon={LayoutGrid}
              label="PREVIEW"
              onClick={() => setGalleryOpen(true)}
              reducedMotion={reducedMotion}
            />
            {project.note && (
              <span className="proj__note-badge">
                <ShieldCheck size={14} aria-hidden="true" />
                {project.note}
              </span>
            )}
          </div>
        </div>
      </motion.article>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {galleryOpen && <GalleryOverlay project={project} onClose={() => setGalleryOpen(false)} />}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

export default function ProjectsSection() {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const reducedMotion = useReducedMotion();
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });
  const showMore = visible < projects.length;

  return (
    <div className="proj-section">
      <motion.div
        className="proj-section__header"
        ref={headerRef}
        initial={reducedMotion ? false : { opacity: 0, y: 26 }}
        animate={headerInView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="proj-section__eyebrow">SELECTED WORK · GITHUB &amp; CAPSTONE</span>
        <h2 id="projects-heading" className="proj-section__heading">
          PROJECTS<span className="proj-section__dot">.</span>
        </h2>
        <p className="proj-section__subtitle">
          Real mobile apps, web dashboards, school systems, and database utilities from{' '}
          <a
            href="https://github.com/graven1101"
            target="_blank"
            rel="noopener noreferrer"
            className="proj-section__gh-link"
          >
            github.com/graven1101 <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </motion.div>

      <div className="proj__list">
        <AnimatePresence>
          {projects.slice(0, visible).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} reducedMotion={reducedMotion} />
          ))}
        </AnimatePresence>
      </div>

      {showMore && (
        <div className="proj__see-more-wrap">
          <ActionPill
            isButton
            icon={ChevronDown}
            label={`SEE MORE (${projects.length - visible} REMAINING)`}
            onClick={() => setVisible((v) => Math.min(v + 2, projects.length))}
            reducedMotion={reducedMotion}
          />
        </div>
      )}
    </div>
  );
}
