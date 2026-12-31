/* CertificateSection.jsx */
import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Award, BadgeCheck, BookOpen, X } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog.js';
import tesdaNc2Thumb from '../assets/certificates/tesda/tesda-nc2-css-thumb.webp';
import tesdaNc2Full from '../assets/certificates/tesda/tesda-nc2-css.webp';
import azureAiThumb from '../assets/certificates/tesda/azure-ai-fundamentals-thumb.webp';
import azureAiFull from '../assets/certificates/tesda/azure-ai-fundamentals.webp';
import aiFundamentalsThumb from '../assets/certificates/tesda/ai-fundamentals-tesda-thumb.webp';
import aiFundamentalsFull from '../assets/certificates/tesda/ai-fundamentals-tesda.webp';
import marketingSeminarThumb from '../assets/certificates/bcp/marketing-me-live-bcp-thumb.webp';
import marketingSeminarFull from '../assets/certificates/bcp/marketing-me-live-bcp.webp';
import './CertificateSection.css';

const CERTIFICATES = [
  {
    title: 'National Certificate II',
    subject: 'Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'Issued Dec 16, 2025',
    thumb: tesdaNc2Thumb,
    image: tesdaNc2Full,
    width: 900,
    height: 1274,
    featured: true,
  },
  {
    title: 'Azure AI Fundamentals',
    subject: 'Microsoft Artificial Intelligence Course',
    issuer: 'TESDA Online Program',
    date: 'Nov 3, 2026',
    thumb: azureAiThumb,
    image: azureAiFull,
    width: 900,
    height: 637,
  },
  {
    title: 'Fundamentals of Artificial Intelligence',
    subject: 'Artificial Intelligence Course',
    issuer: 'TESDA Online Program',
    date: 'Oct 19, 2026',
    thumb: aiFundamentalsThumb,
    image: aiFundamentalsFull,
    width: 900,
    height: 637,
  },
  {
    title: 'Marketing ME Live',
    subject: 'Career Seminar',
    issuer: 'Bestlink College of the Philippines',
    date: 'Oct 7, 2026',
    thumb: marketingSeminarThumb,
    image: marketingSeminarFull,
    width: 900,
    height: 675,
  },
];

const ease = [0.16, 1, 0.3, 1];

function CertificateCard({ certificate, index, onSelect }) {
  return (
    <motion.article
      className={`certificate-card${certificate.featured ? ' certificate-card--featured' : ''}`}
      variants={{
        hidden: { opacity: 0, y: 26 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: index * 0.06, ease } },
      }}
    >
      <button
        className="certificate-card__image-button"
        type="button"
        onClick={() => onSelect(certificate)}
        aria-label={`View ${certificate.title} certificate`}
      >
        <img
          src={certificate.thumb}
          alt={`${certificate.title} — ${certificate.subject} certificate`}
          width={certificate.width}
          height={certificate.height}
          loading="lazy"
          decoding="async"
        />
        <span className="certificate-card__view">
          View certificate <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </button>

      <div className="certificate-card__details">
        <div className="certificate-card__topline">
          <span className="certificate-card__issuer">
            <BadgeCheck size={15} strokeWidth={2.2} aria-hidden="true" />
            {certificate.issuer}
          </span>
          <span className="certificate-card__date">{certificate.date}</span>
        </div>
        <h3>{certificate.title}</h3>
        <p>{certificate.subject}</p>
      </div>
    </motion.article>
  );
}

function CertificateDialog({ certificate, onClose }) {
  const dialogRef = useAccessibleDialog(onClose);

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      className="certificate-dialog"
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} certificate preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="certificate-dialog__content"
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25, ease }}
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={certificate.image}
          alt={`${certificate.title} — ${certificate.subject} full certificate`}
          decoding="async"
        />
        <button
          className="certificate-dialog__close"
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function CertificateSection() {
  const ref = useRef(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div className="certificates">
      <motion.div
        ref={ref}
        className="certificates__inner"
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div
          className="certificates__intro"
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
          }}
        >
          <div>
            <span className="certificates__eyebrow">LEARNING &amp; CREDENTIALS</span>
            <h2 id="certificates-heading">
              CERTIFICATES<span className="certificates__dot">.</span>
            </h2>
          </div>
          <p>
            A growing collection of nationally recognized TESDA certifications, AI coursework,
            and career development seminars aligned with my resume.
          </p>
        </motion.div>

        <div className="certificates__grid">
          {CERTIFICATES.map((certificate, index) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              index={index}
              onSelect={setSelectedCertificate}
            />
          ))}
        </div>

        <motion.div
          className="certificates__additional"
          variants={{
            hidden: { opacity: 0, y: 16 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.25, ease } },
          }}
        >
          <div className="certificates__additional-icon" aria-hidden="true">
            <BookOpen size={18} />
          </div>
          <div className="certificates__additional-copy">
            <span className="certificates__additional-tag">OTHER — ACADEMIC SEMINAR</span>
            <h3>Research Seminar (2025)</h3>
          </div>
          <span className="certificates__additional-pill">LISTED ON RESUME</span>
        </motion.div>

        <motion.p
          className="certificates__note"
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.32 } } }}
        >
          <Award size={15} aria-hidden="true" /> Select any credential card above to view the original certificate.
        </motion.p>
      </motion.div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCertificate && (
              <CertificateDialog certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
