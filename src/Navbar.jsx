import { useEffect, useState } from "react";
import { REGISTER_URL } from "../data";
import "./Navbar.css";

const LINKS = [
  { id: "inspiria", label: "Home" },
  { id: "schedule", label: "Schedule" },
  { id: "testimonials", label: "Testimonials" },
  { id: "register", label: "Register", external: REGISTER_URL },
];

export default function Navbar({ ready = true }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inspiria");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`nav-bar ${ready ? "is-ready" : ""}`}>
        {/* Left spacer reserved for the top-left docked Intro logo */}
        <div className="nav-brand-spacer" aria-hidden="true" />

        {/* Desktop Links (matching Inspiria 5.0 structure) */}
        <nav className="nav-links-desktop" aria-label="Main Navigation">
          {LINKS.map((link) => {
            const href = link.external || `#${link.id}`;
            return (
              <a
                key={link.id}
                href={href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className={`nav-item ${active === link.id ? "is-active" : ""} ${
                  link.id === "register" ? "nav-pill-cta" : ""
                }`}
                onClick={() => setActive(link.id)}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`nav-burger ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((p) => !p)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Phone-Adaptive Slide-Out Drawer */}
      <div className={`nav-mobile-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="nav-mobile-panel">
          {LINKS.map((link, idx) => {
            const href = link.external || `#${link.id}`;
            return (
              <a
                key={link.id}
                href={href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                style={{ "--i": idx }}
                className={`nav-mobile-link ${link.id === "register" ? "is-cta" : ""}`}
                onClick={() => {
                  setActive(link.id);
                  setOpen(false);
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
