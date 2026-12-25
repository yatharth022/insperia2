import { useEffect, useRef, useState } from "react";
import { ABOUT, EVENT, GALLERY, ORGANIZER, SCHEDULE, SPEAKERS, TPC_POINTS } from "../data";
import WebThreads from "./WebThreads";
import "./Schedule.css";

const TABS = [
  { id: "overview", label: EVENT.toUpperCase() },
  { id: "speaker", label: "SPEAKER" },
  { id: "gallery", label: "IMAGE GALLERY" },
  { id: "tpc", label: `ABOUT ${ORGANIZER}` },
];

function SpeakerPhoto({ name, photo }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="sched-speaker-avatar">
      {!failed && photo ? (
        <img src={photo} alt={name} onError={() => setFailed(true)} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

function GalleryThumb({ item }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="sched-gallery-item">
      <div className="sched-gallery-media">
        {!failed && item.src ? (
          <img src={item.src} alt={item.caption} onError={() => setFailed(true)} />
        ) : (
          <div className="sched-gallery-fallback">
            <span>{item.tag}</span>
          </div>
        )}
      </div>
      <p>{item.caption}</p>
    </div>
  );
}

function ScrollTimeline({ items }) {
  const listRef = useRef(null);
  const [visibleSet, setVisibleSet] = useState(() =>
    typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
      ? new Set(items.map((_, i) => i))
      : new Set()
  );
  const [railPct, setRailPct] = useState(0);

  useEffect(() => {
    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisibleSet(new Set(items.map((_, i) => i)));
      setRailPct(100);
      return;
    }

    const container = listRef.current;
    if (!container) return;

    const rows = [...container.querySelectorAll(".timeline-row")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-idx"));
          if (entry.isIntersecting) {
            setVisibleSet((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
            // Reset items below viewport so scrolling back down replays smoothly
            setVisibleSet((prev) => {
              if (!prev.has(idx)) return prev;
              const next = new Set(prev);
              next.delete(idx);
              return next;
            });
          }
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -14% 0px" }
    );

    rows.forEach((row) => observer.observe(row));

    const updateRail = () => {
      const rect = container.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const pct = Math.max(0, Math.min(100, ((triggerY - rect.top) / Math.max(1, rect.height)) * 100));
      setRailPct(pct);
    };

    updateRail();
    window.addEventListener("scroll", updateRail, { passive: true });
    window.addEventListener("resize", updateRail);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateRail);
      window.removeEventListener("resize", updateRail);
    };
  }, [items]);

  return (
    <div ref={listRef} className="timeline-list" style={{ "--rail-pct": `${railPct.toFixed(1)}%` }}>
      <div className="timeline-spine" aria-hidden="true">
        <div className="timeline-spine-fill" />
      </div>

      {items.map((item, idx) => {
        const isShown = visibleSet.has(idx);
        return (
          <div
            key={item.title}
            data-idx={idx}
            className={`timeline-row ${isShown ? "is-visible" : ""}`}
            style={{ "--i": idx }}
          >
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-dot" />
            </div>

            <div className="timeline-card">
              <div className="timeline-time">
                <strong>{item.time}</strong>
                <small>{item.tag}</small>
              </div>
              <div className="timeline-info">
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Schedule() {
  const [tab, setTab] = useState("overview");

  return (
    <section id="schedule" className="schedule-section">
      {/* Seamlessly blended WebThreads WebGL2 background matched to Home palette */}
      <div className="schedule-threads-bg" aria-hidden="true">
        <WebThreads
          colors={["#52E5D4", "#7C8CFF", "#F0C97D"]}
          coreColor="#FFFFFF"
          backgroundColor="transparent"
          threadCount={8}
          speed={0.22}
          frequency={4.6}
          spread={0.22}
          taper={0.9}
          position={0.5}
          pinch={0.5}
          depth={0.45}
          pulses={0.42}
          glow={0.022}
          brightness={0.72}
          fade={0.35}
          mouseInteraction
          pulseOnClick
        />
      </div>

      {/* Top connector seam from Home */}
      <div className="schedule-seam" aria-hidden="true" />

      <div className="schedule-container">
        <header className="schedule-header">
          <h2 className="schedule-title">Event Schedule</h2>
          <div className="schedule-underline" />
        </header>

        {/* Inspiria 5.0 4-Tab Switcher */}
        <div className="schedule-tabs" role="tablist" aria-label="Event Schedule Tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`schedule-tab-btn ${tab === t.id ? "is-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Active Tab Glass Panel */}
        <div className="schedule-panel" role="tabpanel" key={tab}>
          {tab === "overview" && (
            <div className="tab-overview">
              <h3>Welcome to {EVENT}</h3>
              <p className="tab-overview-copy">{ABOUT}</p>
              <ScrollTimeline items={SCHEDULE} />
            </div>
          )}

          {tab === "speaker" && (
            <div className="tab-speakers">
              {SPEAKERS.map((sp, idx) => (
                <article
                  key={sp.name}
                  className="sched-speaker-card"
                  style={{ "--i": idx }}
                >
                  <SpeakerPhoto name={sp.name} photo={sp.photo} />
                  <div className="sched-speaker-meta">
                    <span className="sched-badge">{sp.session}</span>
                    <h4>{sp.name}</h4>
                    <p className="sched-role">{sp.role}</p>
                    <p className="sched-topic">“{sp.topic}”</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === "gallery" && (
            <div className="tab-gallery">
              {GALLERY.map((item) => (
                <GalleryThumb key={item.caption} item={item} />
              ))}
            </div>
          )}

          {tab === "tpc" && (
            <div className="tab-tpc">
              <h3>About {ORGANIZER}</h3>
              <p className="tab-overview-copy">
                The Training & Placement Committee of Pillai College of Engineering empowers students
                to bridge academic learning with corporate expectations through mentorship, industry
                connect, and {EVENT}.
              </p>
              <ul className="tpc-pillars">
                {TPC_POINTS.map((point, idx) => (
                  <li key={point} style={{ "--i": idx }}>
                    <span className="pillar-num">0{idx + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
