import { EVENT, FOOTER_DATA, MOTTO, ORGANIZER } from "../data";
import "./Footer.css";

export default function Footer() {
  return (
    <footer id="footer" className="insp-footer">
      <div className="footer-seam" aria-hidden="true" />

      <div className="footer-grid">
        {/* TPC-PCE Brand Block (left, matching Inspiria 5.0) */}
        <div className="footer-brand-col">
          <a
            href={FOOTER_DATA.tpcUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-logo-link"
          >
            <svg className="footer-crest" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <polygon
                points="24,4 42,14 42,34 24,44 6,34 6,14"
                stroke="#52e5d4"
                strokeWidth="2.2"
                fill="rgba(82,229,212,0.08)"
              />
              <path
                d="M17 16v16M24 16h7a4 4 0 0 1 0 8h-7v8h8"
                stroke="#52e5d4"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div>
              <strong>{ORGANIZER}</strong>
              <small>Pillai College of Engineering</small>
            </div>
          </a>
          <p className="footer-motto">
            {EVENT} • {MOTTO}
          </p>
        </div>

        {/* Links */}
        <div className="footer-col">
          <h3>Links</h3>
          <ul>
            {FOOTER_DATA.links.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Team */}
        <div className="footer-col">
          <h3>Team</h3>
          <ul>
            {FOOTER_DATA.team.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Other Services */}
        <div className="footer-col">
          <h3>Other services</h3>
          <ul>
            {FOOTER_DATA.otherServices.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Socials */}
        <div className="footer-col">
          <h3>Contact</h3>
          <ul className="footer-contact-list">
            {FOOTER_DATA.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`}>{phone}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${FOOTER_DATA.email}`}>{FOOTER_DATA.email}</a>
            </li>
          </ul>

          <div className="footer-socials">
            <a
              href={FOOTER_DATA.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={FOOTER_DATA.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href={FOOTER_DATA.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 11v5M8 8v.01M12 16v-5c0-1.5 1-2 2-2s2 .5 2 2v5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {ORGANIZER} • {EVENT}</span>
        <span>New Panvel</span>
      </div>
    </footer>
  );
}
