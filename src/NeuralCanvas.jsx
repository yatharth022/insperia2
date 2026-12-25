import { useEffect, useRef } from "react";

/**
 * Premium 3D-Projected Neural Network Canvas:
 * - True 3D perspective (x, y, z) rotating & breathing neural constellation
 * - Additive-blended gradient synapses + depth fog
 * - Glowing hub neurons with pulsing outer rings
 * - Comet-tailed neural signal cascades + arrival flare + tap/click burst
 * - Phone-adaptive density and portrait FOV scaling
 */
export default function NeuralCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;

    let nodes = [];
    const pulses = [];
    const flares = [];
    const dust = [];
    const pointer = {
      x: -9999,
      y: -9999,
      tx: 0,
      ty: 0,
      rx: 0,
      ry: 0,
      active: false,
    };

    const PALETTE = {
      cyan: [82, 235, 220],
      indigo: [128, 148, 255],
      violet: [176, 118, 255],
      gold: [246, 206, 128],
    };

    const initScene = () => {
      const isMobile = width < 640;
      const count = isMobile ? 54 : width < 1024 ? 78 : 108;
      const spreadX = isMobile ? 420 : 680;
      const spreadY = isMobile ? 520 : 460;
      const spreadZ = isMobile ? 420 : 560;

      nodes = Array.from({ length: count }, (_, i) => {
        const isHub = i % 6 === 0;
        const tone = isHub
          ? i % 12 === 0
            ? "gold"
            : "cyan"
          : i % 3 === 0
            ? "indigo"
            : i % 7 === 0
              ? "violet"
              : "cyan";
        return {
          bx: (Math.random() - 0.5) * spreadX * 2,
          by: (Math.random() - 0.5) * spreadY * 2,
          bz: (Math.random() - 0.5) * spreadZ * 2,
          ox: Math.random() * Math.PI * 2,
          oy: Math.random() * Math.PI * 2,
          oz: Math.random() * Math.PI * 2,
          driftSpeed: 0.25 + Math.random() * 0.35,
          isHub,
          tone,
          baseRadius: isHub ? 2.8 + Math.random() * 1.2 : 1.25 + Math.random() * 1.35,
          pulsePhase: Math.random() * Math.PI * 2,
          px: 0,
          py: 0,
          pz: 0,
          scale: 1,
          energy: 0,
        };
      });

      const dustCount = isMobile ? 45 : 85;
      dust.length = 0;
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.45 + Math.random() * 1.1,
          vy: -0.08 - Math.random() * 0.16,
          alpha: 0.12 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
      if (prefersReduced) drawFrame(0);
    };

    const spawnPulse = (fromIdx, toIdx, warm = false, depth = 1) => {
      if (pulses.length > 48) return;
      pulses.push({
        fromIdx,
        toIdx,
        t: 0,
        speed: 0.022 + Math.random() * 0.018,
        warm,
        depth,
      });
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.tx = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, height) - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e) => {
      if (prefersReduced || nodes.length === 0) return;
      const cx = e.clientX;
      const cy = e.clientY;
      const nearest = nodes
        .map((n, idx) => ({ idx, d: Math.hypot(n.px - cx, n.py - cy) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 5);

      for (const item of nearest) {
        const src = nodes[item.idx];
        src.energy = 1;
        flares.push({ x: src.px, y: src.py, r: 4, alpha: 0.75, rgb: PALETTE.gold });
        const partner = nodes
          .map((n, idx) => ({
            idx,
            d: idx === item.idx ? 99999 : Math.hypot(n.px - src.px, n.py - src.py),
          }))
          .sort((a, b) => a.d - b.d)[0];
        if (partner && partner.d < 260) {
          spawnPulse(item.idx, partner.idx, true, 2);
        }
      }
    };

    let lastPulseAt = 0;

    const drawFrame = (now) => {
      const t = now * 0.001;
      const isMobile = width < 640;
      const fov = isMobile ? 540 : 720;
      const linkDist3D = isMobile ? 210 : 255;

      // Smooth cursor-driven 3D camera tilt
      pointer.rx += (pointer.tx * 0.24 - pointer.rx) * 0.04;
      pointer.ry += (pointer.ty * 0.16 - pointer.ry) * 0.04;

      const rotY = t * 0.055 + pointer.rx;
      const rotX = Math.sin(t * 0.04) * 0.12 - pointer.ry;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // 1. Deep velvet void & breathing volumetric nebula
      ctx.globalCompositeOperation = "source-over";
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.9
      );
      bg.addColorStop(0, "#0b162d");
      bg.addColorStop(0.42, "#050b18");
      bg.addColorStop(1, "#010308");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Soft ambient light pools
      const nebA = ctx.createRadialGradient(
        width * (0.25 + Math.sin(t * 0.15) * 0.05),
        height * 0.28,
        0,
        width * 0.25,
        height * 0.28,
        width * 0.52
      );
      nebA.addColorStop(0, "rgba(82, 235, 220, 0.075)");
      nebA.addColorStop(1, "rgba(82, 235, 220, 0)");
      ctx.fillStyle = nebA;
      ctx.fillRect(0, 0, width, height);

      const nebB = ctx.createRadialGradient(
        width * (0.78 + Math.cos(t * 0.12) * 0.05),
        height * 0.72,
        0,
        width * 0.78,
        height * 0.72,
        width * 0.54
      );
      nebB.addColorStop(0, "rgba(138, 120, 255, 0.085)");
      nebB.addColorStop(1, "rgba(138, 120, 255, 0)");
      ctx.fillStyle = nebB;
      ctx.fillRect(0, 0, width, height);

      // Ambient micro-dust
      for (const d of dust) {
        if (!prefersReduced) {
          d.y += d.vy;
          if (d.y < -4) d.y = height + 4;
        }
        const a = d.alpha * (0.6 + 0.4 * Math.sin(t * 1.5 + d.phase));
        ctx.fillStyle = `rgba(180, 215, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Project all neural nodes in 3D space
      for (const n of nodes) {
        const oscX = prefersReduced ? 0 : Math.sin(t * n.driftSpeed + n.ox) * 24;
        const oscY = prefersReduced ? 0 : Math.cos(t * n.driftSpeed + n.oy) * 22;
        const oscZ = prefersReduced ? 0 : Math.sin(t * n.driftSpeed * 0.8 + n.oz) * 24;

        const x0 = n.bx + oscX;
        const y0 = n.by + oscY;
        const z0 = n.bz + oscZ;

        // Rotate Y then X
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const zCam = z2 + 640;
        const scale = fov / Math.max(120, zCam);
        n.px = width * 0.5 + x1 * scale;
        n.py = height * 0.5 + y2 * scale;
        n.pz = zCam;
        n.scale = scale;
        n.rx3 = x0;
        n.ry3 = y0;
        n.rz3 = z0;
        n.energy = Math.max(0, n.energy - 0.025);
      }

      // Switch to additive glow blending for synapses, signals & neurons
      ctx.globalCompositeOperation = "lighter";

      // 3. Draw glowing gradient synapses in 3D proximity
      const activeEdges = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (a.pz < 140 || a.px < -120 || a.px > width + 120 || a.py < -120 || a.py > height + 120) {
          continue;
        }
        const depthFadeA = Math.min(1, Math.max(0.12, 1.35 - a.pz / 1050));

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (b.pz < 140) continue;

          const dist3D = Math.hypot(a.rx3 - b.rx3, a.ry3 - b.ry3, a.rz3 - b.rz3);
          if (dist3D > linkDist3D) continue;

          const proximity = 1 - dist3D / linkDist3D;
          const depthFadeB = Math.min(1, Math.max(0.12, 1.35 - b.pz / 1050));
          const depthFade = Math.min(depthFadeA, depthFadeB);

          let pointerBoost = 0;
          if (pointer.active) {
            const md = Math.hypot((a.px + b.px) * 0.5 - pointer.x, (a.py + b.py) * 0.5 - pointer.y);
            if (md < 180) pointerBoost = (1 - md / 180) * 0.45;
          }

          const energyBoost = Math.max(a.energy, b.energy) * 0.35;
          const alpha = Math.min(0.62, (proximity * 0.22 + pointerBoost + energyBoost) * depthFade);
          if (alpha < 0.015) continue;

          const rgbA = PALETTE[a.tone];
          const rgbB = PALETTE[b.tone];
          const grad = ctx.createLinearGradient(a.px, a.py, b.px, b.py);
          grad.addColorStop(0, `rgba(${rgbA[0]}, ${rgbA[1]}, ${rgbA[2]}, ${alpha})`);
          grad.addColorStop(1, `rgba(${rgbB[0]}, ${rgbB[1]}, ${rgbB[2]}, ${alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = (0.55 + proximity * 0.9 + pointerBoost * 1.1) * Math.min(1.25, (a.scale + b.scale) * 0.5);
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.stroke();

          if (proximity > 0.32 && depthFade > 0.35) {
            activeEdges.push([i, j]);
          }
        }
      }

      // 4. Spawn organic neural cascades
      if (!prefersReduced && activeEdges.length > 0 && now - lastPulseAt > 150) {
        lastPulseAt = now;
        const [i, j] = activeEdges[Math.floor(Math.random() * activeEdges.length)];
        const flip = Math.random() < 0.5;
        spawnPulse(flip ? i : j, flip ? j : i, Math.random() < 0.24, 1);
      }

      // 5. Render comet-tailed neural signals
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        if (!a || !b || p.t >= 1) {
          if (b) {
            b.energy = 1;
            const rgb = p.warm ? PALETTE.gold : PALETTE.cyan;
            flares.push({ x: b.px, y: b.py, r: 2.5, alpha: 0.6, rgb });
            // Cascade jump to a neighbor
            if (p.depth > 0 && activeEdges.length > 0 && Math.random() < 0.55) {
              const nextEdge = activeEdges.find(([u, v]) => u === p.toIdx || v === p.toIdx);
              if (nextEdge) {
                const nextTarget = nextEdge[0] === p.toIdx ? nextEdge[1] : nextEdge[0];
                if (nextTarget !== p.fromIdx) {
                  spawnPulse(p.toIdx, nextTarget, p.warm, p.depth - 1);
                }
              }
            }
          }
          pulses.splice(i, 1);
          continue;
        }

        const rgb = p.warm ? PALETTE.gold : PALETTE.cyan;
        const tailT = Math.max(0, p.t - 0.18);
        const hx = a.px + (b.px - a.px) * p.t;
        const hy = a.py + (b.py - a.py) * p.t;
        const tx = a.px + (b.px - a.px) * tailT;
        const ty = a.py + (b.py - a.py) * tailT;

        const tailGrad = ctx.createLinearGradient(tx, ty, hx, hy);
        tailGrad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
        tailGrad.addColorStop(1, `rgba(255, 255, 255, 0.95)`);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = p.warm ? 2.4 : 1.9;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();

        const headGlow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 10);
        headGlow.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        headGlow.addColorStop(0.35, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.75)`);
        headGlow.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(hx, hy, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Arrival synaptic flares
      for (let i = flares.length - 1; i >= 0; i--) {
        const f = flares[i];
        f.r += 1.25;
        f.alpha *= 0.9;
        ctx.strokeStyle = `rgba(${f.rgb[0]}, ${f.rgb[1]}, ${f.rgb[2]}, ${f.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.stroke();
        if (f.alpha < 0.03) flares.splice(i, 1);
      }

      // 7. Render luminous multi-ring neurons
      for (const n of nodes) {
        if (n.pz < 140 || n.px < -60 || n.px > width + 60 || n.py < -60 || n.py > height + 60) {
          continue;
        }
        const depthFade = Math.min(1, Math.max(0.15, 1.35 - n.pz / 1050));
        const rgb = PALETTE[n.tone];
        const pulse = 0.72 + 0.28 * Math.sin(t * 2.1 + n.pulsePhase);

        let pointerBoost = 0;
        if (pointer.active) {
          const pd = Math.hypot(n.px - pointer.x, n.py - pointer.y);
          if (pd < 165) pointerBoost = (1 - pd / 165) * 0.65;
        }

        const r = n.baseRadius * n.scale * (1 + n.energy * 0.45 + pointerBoost * 0.35);
        const alpha = Math.min(1, depthFade * pulse + n.energy * 0.45 + pointerBoost * 0.4);

        // Soft outer aura
        const auraR = r * (n.isHub ? 6.2 : 4.2);
        const aura = ctx.createRadialGradient(n.px, n.py, 0, n.px, n.py, auraR);
        aura.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha * 0.58})`);
        aura.addColorStop(0.45, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha * 0.16})`);
        aura.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(n.px, n.py, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp hub ring
        if (n.isHub) {
          ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha * 0.5})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(n.px, n.py, r * 2.2 + Math.sin(t * 2 + n.pulsePhase) * 1.1, 0, Math.PI * 2);
          ctx.stroke();
        }

        // White-hot synaptic core
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 0.95)})`;
        ctx.beginPath();
        ctx.arc(n.px, n.py, Math.max(0.9, r * 0.65), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      if (!prefersReduced) raf = requestAnimationFrame(drawFrame);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown);
    if (!prefersReduced) raf = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
