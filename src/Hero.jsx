import { useEffect, useState } from "react";
import { EVENT, EVENT_DATE, REGISTER_URL, TAGLINE } from "../data";
import "./Hero.css";

function getTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    mins: Math.floor((totalSeconds % 3600) / 60),
    secs: totalSeconds % 60,
  };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function Hero({ ready = true }) {
  const [time, setTime] = useState(() => getTimeLeft(EVENT_DATE));
  const words = EVENT.toUpperCase().split(/\s+/);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(EVENT_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: pad(time.days) },
    { label: "Hours", value: pad(time.hours) },
    { label: "Mins", value: pad(time.mins) },
    { label: "Secs", value: pad(time.secs) },
  ];

  return (
    <section id="inspiria" className={`hero-stage ${ready ? "is-ready" : ""}`}>
      <div className="hero-content">
        <p className="hero-kicker">{TAGLINE}</p>

        <div className="hero-countdown-wrap" aria-label="Countdown">
          <div className="hero-countdown">
            {units.map((u, idx) => (
              <div
                key={u.label}
                className="countdown-tile"
                style={{ "--i": idx }}
              >
                <strong key={u.value} className="countdown-digit">
                  {u.value}
                </strong>
                <span className="countdown-unit">{u.label}</span>
              </div>
            ))}
          </div>
        </div>

        <h1 className="hero-heading" aria-label={EVENT}>
          {words.map((word, idx) => (
            <span
              key={word}
              className={idx === words.length - 1 ? "hero-version" : "hero-word"}
            >
              {word}
            </span>
          ))}
        </h1>

        <div className="hero-cta-row">
          <a
            href={REGISTER_URL || "#schedule"}
            target={REGISTER_URL ? "_blank" : undefined}
            rel={REGISTER_URL ? "noreferrer" : undefined}
            className="hero-register-btn"
          >
            REGISTER
          </a>
        </div>
      </div>

      {/* Minimal glowing neural conduit connecting Home down into Schedule */}
      <a href="#schedule" className="hero-scroll-conduit" aria-label="Scroll to Event Schedule">
        <span className="conduit-line" aria-hidden="true">
          <i className="conduit-pulse" />
        </span>
        <span className="conduit-node" aria-hidden="true" />
      </a>
    </section>
  );
}
