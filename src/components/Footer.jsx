/* Footer.jsx */
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span className="footer__copy">© {year} Raven Vincent M. Gutierrez</span>
      <span className="footer__status">
        <span className="footer__dot" aria-hidden="true" />
        QUEZON CITY, PH · BSIT
      </span>
    </footer>
  );
}
