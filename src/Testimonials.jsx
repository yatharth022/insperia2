import { TESTIMONIALS } from "../data";
import Galaxy from "./Galaxy";
import "./Testimonials.css";

const SPARKLES = [
  { top: "12%", left: "14%", delay: "0s", size: 12 },
  { top: "18%", left: "86%", delay: "0.7s", size: 10 },
  { top: "76%", left: "22%", delay: "1.3s", size: 11 },
  { top: "82%", left: "78%", delay: "0.4s", size: 13 },
];

export default function Testimonials() {
  const trackItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="testimonials-section">
      {/* Galaxy WebGL2 Starfield matched to Home & Schedule palette */}
      <div className="testimonials-galaxy-bg" aria-hidden="true">
        <Galaxy
          starColors={["#52E5D4", "#7C8CFF", "#F0C97D", "#FFFFFF"]}
          density={0.95}
          glowIntensity={0.35}
          flareIntensity={1}
          starSpeed={0.45}
          rotationSpeed={0.08}
          twinkleIntensity={0.45}
          mouseRepulsion
          clickWarp
          transparent
        />
      </div>

      {/* Neural Connector Seam from Schedule */}
      <div className="testimonials-seam" aria-hidden="true">
        <span className="testimonials-seam-node" />
      </div>

      <div className="testimonials-content">
        <div className="testimonials-header">
          <h2 className="testimonials-title">Testimonials</h2>
          <div className="testimonials-underline" />
        </div>

        <div className="marquee-viewport" aria-label="Student testimonials">
          <div className="marquee-track">
            {trackItems.map((item, idx) => (
              <article key={`${item.name}-${idx}`} className="sparkle-card">
                {SPARKLES.map((sp, sIdx) => (
                  <span
                    key={sIdx}
                    className="card-sparkle"
                    aria-hidden="true"
                    style={{
                      top: sp.top,
                      left: sp.left,
                      animationDelay: `${parseFloat(sp.delay) + (idx % 3) * 0.45}s`,
                      fontSize: `${sp.size}px`,
                    }}
                  >
                    ✦
                  </span>
                ))}

                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <p className="quote-body">{item.quote}</p>

                <footer className="quote-footer">
                  <strong>{item.name}</strong>
                  <span>{item.branch}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
