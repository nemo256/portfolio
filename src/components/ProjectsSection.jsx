/* ProjectsSection.jsx */
import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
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
import './ProjectsSection.css';
import { BorderBeam } from './ui/border-beam.jsx';

const PAGE_SIZE = 3;

function ActionPill({ href, icon: Icon, label, onClick, isButton }) {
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
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        {inner}
      </motion.button>
    );
  }
  if (!href) return null;
  return (
    <motion.a
      href={href}
      className="proj__icon-btn-wrap"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {inner}
    </motion.a>
  );
}

function GalleryOverlay({ project, onClose }) {
  const [current, setCurrent] = useState(0);
  const imgs = project.images;
  const prev = () => setCurrent((i) => (i - 1 + imgs.length) % imgs.length);
  const next = () => setCurrent((i) => (i + 1) % imgs.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (imgs.length > 1 && e.key === 'ArrowLeft') prev();
      if (imgs.length > 1 && e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, imgs.length]);

  return (
    <motion.div
      className="gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} preview gallery`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="gallery-backdrop" onClick={onClose} />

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
            <h4 className="gallery-title">{project.title}</h4>
          </div>
          <button type="button" className="gallery-close" onClick={onClose} aria-label="Close gallery">
            ✕
          </button>
        </div>

        <div className="gallery-img-wrap">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={imgs[current]}
              alt={`${project.title} preview ${current + 1}`}
              className="gallery-img"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            />
          </AnimatePresence>

          {imgs.length > 1 && (
            <>
              <button type="button" className="gallery-arrow gallery-arrow--left" onClick={prev} aria-label="Previous image">
                <ChevronLeft size={20} />
              </button>
              <button type="button" className="gallery-arrow gallery-arrow--right" onClick={next} aria-label="Next image">
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <div className="gallery-img-counter">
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
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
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
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="proj__card-img-wrap"
          role="button"
          tabIndex={0}
          onClick={() => setGalleryOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setGalleryOpen(true);
            }
          }}
          aria-label={`Inspect ${project.title} screens`}
        >
          <motion.img
            src={project.images[0]}
            alt={project.title}
            className="proj__card-img"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="proj__card-overlay" />
          <div className="proj__card-hint">
            <LayoutGrid size={12} aria-hidden="true" />
            <span>{project.images.length} {project.images.length === 1 ? 'SHOT' : 'SHOTS'}</span>
          </div>
          <BorderBeam
            size={240}
            duration={7 + index * 1.1}
            colorFrom={beam.from}
            colorTo={beam.to}
            borderWidth={1.5}
            delay={index * 1.4}
          />
        </div>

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
            <ActionPill href={project.demo} icon={ExternalLink} label="LIVE DEMO" />
            <ActionPill href={project.github} icon={Github} label="VIEW CODE" />
            <ActionPill
              isButton
              icon={LayoutGrid}
              label="PREVIEW"
              onClick={() => setGalleryOpen(true)}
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
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });
  const showMore = visible < projects.length;

  return (
    <div className="proj-section">
      <motion.div
        className="proj-section__header"
        ref={headerRef}
        initial={{ opacity: 0, y: 26 }}
        animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="proj-section__eyebrow">SELECTED WORK · GITHUB &amp; CAPSTONE</span>
        <h2 className="proj-section__heading">
          PROJECTS<span className="proj-section__dot">.</span>
        </h2>
        <p className="proj-section__subtitle">
          Real mobile apps, web dashboards, school systems, and database utilities from{' '}
          <a
            href="https://github.com/graven1101-ship-it"
            target="_blank"
            rel="noreferrer"
            className="proj-section__gh-link"
          >
            github.com/graven1101-ship-it <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </motion.div>

      <div className="proj__list">
        <AnimatePresence>
          {projects.slice(0, visible).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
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
          />
        </div>
      )}
    </div>
  );
}
