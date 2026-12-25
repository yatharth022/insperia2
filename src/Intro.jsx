import { useEffect, useRef, useState } from "react";
import { EVENT } from "../data";
import "./Intro.css";

const RADIUS = 62;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const COUNT_DURATION = 500; // 1 -> 100 in 5 seconds

export default function Intro({ ready, runId, onReady, onSkip }) {
  const [count, setCount] = useState(1);
  const [stage, setStage] = useState(() => (ready ? "done" : "counting")); // counting | blast | fly | done

  const logoRef = useRef(null);
  const starRef = useRef(null);
  const burstRef = useRef(null);

  useEffect(() => {
    if (ready) {
      setStage("done");
      setCount(100);
      return;
    }

    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setStage("done");
      setCount(100);
      onReady();
      return;
    }

    let cancelled = false;
    let raf = 0;
    const logo = logoRef.current;
    const star = starRef.current;
    const burst = burstRef.current;
    if (!logo || !star || !burst) return;

    // Reset docked logo state for replay
    setStage("counting");
    setCount(1);
    logo.style.opacity = "0";
    logo.style.transform = "";
    star.style.opacity = "0";

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const start = performance.now();

    const runSequence = async () => {
      // 1. Circular count 1 -> 100 over 5 seconds
      await new Promise((resolve) => {
        const tick = (now) => {
          if (cancelled) return;
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / COUNT_DURATION);
          // Smooth easing near end while staying natural 1..100
          const val = Math.max(1, Math.min(100, Math.floor(progress * 99) + 1));
          setCount(val);
          if (progress < 1) {
            raf = requestAnimationFrame(tick);
          } else {
            setCount(100);
            resolve();
          }
        };
        raf = requestAnimationFrame(tick);
      });
      if (cancelled) return;

      await wait(120);
      if (cancelled) return;

      // 2. Comet streaks in from top-right to center and blasts Inspiria
      setStage("blast");
      await Promise.race([document.fonts.ready, wait(400)]);
      if (cancelled) return;

      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.5;
      const angleDeg = (Math.atan2(cy + 40, cx - (window.innerWidth + 60)) * 180) / Math.PI;
      star.style.setProperty("--tail", `${angleDeg}deg`);

      await star.animate(
        [
          { transform: `translate(${window.innerWidth + 60}px, -60px)`, opacity: 1 },
          { transform: `translate(${cx}px, ${cy}px)`, opacity: 1 },
        ],
        { duration: 540, easing: "cubic-bezier(0.32, 0, 0.67, 0)", fill: "forwards" }
      ).finished;
      if (cancelled) return;

      star.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" });

      // Radial comet blast
      burst.style.left = `${cx}px`;
      burst.style.top = `${cy}px`;
      burst.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.08)", opacity: 1 },
          { transform: "translate(-50%, -50%) scale(3.4)", opacity: 0 },
        ],
        { duration: 680, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );

      // Reveal Inspiria title at center right on blast
      logo.style.transform = "none";
      const home = logo.getBoundingClientRect();
      const maxScale = window.innerWidth < 640 ? 1.85 : 2.55;
      const k = Math.min(maxScale, (window.innerWidth * 0.82) / Math.max(1, home.width));
      const targetLeft = (window.innerWidth - home.width * k) / 2;
      const targetTop = (window.innerHeight - home.height * k) / 2;
      const centerTransform = `translate(${targetLeft - home.left}px, ${targetTop - home.top}px) scale(${k})`;

      logo.style.opacity = "1";
      logo.style.transform = centerTransform;

      await logo.animate(
        [
          { transform: `${centerTransform} scale(0.7)`, opacity: 0, filter: "blur(8px)" },
          { transform: centerTransform, opacity: 1, filter: "blur(0px)" },
        ],
        { duration: 480, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      ).finished;
      if (cancelled) return;

      await wait(420);
      if (cancelled) return;

      // 3. Brand glides smoothly to the top-left corner
      setStage("fly");
      logo.style.transform = "none";
      await logo.animate([{ transform: centerTransform }, { transform: "none" }], {
        duration: 1050,
        easing: "cubic-bezier(0.65, 0, 0.2, 1)",
      }).finished;
      if (cancelled) return;

      setStage("done");
      onReady();
    };

    runSequence().catch(() => {});

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      [...star.getAnimations(), ...burst.getAnimations(), ...logo.getAnimations()].forEach((a) =>
        a.cancel()
      );
      logo.style.transform = "";
      logo.style.opacity = "1";
    };
  }, [runId, ready, onReady]);

  const dashOffset = CIRCUMFERENCE * (1 - count / 100);

  return (
    <>
      {/* Persistent Brand Title (flies from center to top-left corner and stays docked) */}
      <a
        ref={logoRef}
        href="#inspiria"
        className={`brand-dock ${ready || stage === "done" ? "is-docked" : ""}`}
        aria-label={EVENT}
      >
        <span className="brand-dot" aria-hidden="true" />
        <span className="brand-name">{EVENT}</span>
      </a>

      {/* Intro Overlay (Circular 1..100 Loader + Comet + Blast) */}
      {!ready && (
        <div className={`intro-stage intro-${stage}`} aria-live="polite">
          {stage === "counting" && (
            <div className="loader-wrap">
              <div className="loader-ring-box">
                <svg className="loader-svg" viewBox="0 0 150 150" aria-hidden="true">
                  <circle className="loader-track" cx="75" cy="75" r={RADIUS} />
                  <circle
                    className="loader-progress"
                    cx="75"
                    cy="75"
                    r={RADIUS}
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <div className="loader-readout">
                  <span className="loader-num">{String(count).padStart(2, "0")}</span>
                  <span className="loader-pct">%</span>
                </div>
              </div>
            </div>
          )}

          <button type="button" className="intro-skip" onClick={onSkip}>
            SKIP ›
          </button>
        </div>
      )}

      {/* Comet & Blast VFX nodes */}
      <div ref={starRef} className="intro-comet" aria-hidden="true" />
      <div ref={burstRef} className="intro-burst" aria-hidden="true" />
    </>
  );
}
