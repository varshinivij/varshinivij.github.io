import { useEffect, useRef } from "react";

// Fully animated canvas neural network — white/gray on black,
// with traveling pulses, glowing nodes, and flowing particle trails.
export default function InnovationDiagram() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let w, h;

    // Network config — 5 layers, more nodes for density
    const layerCounts = [4, 6, 8, 6, 4];
    const nodes = [];
    const edges = [];
    const pulses = [];
    const particles = [];

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNetwork();
    }

    function buildNetwork() {
      nodes.length = 0;
      edges.length = 0;

      const marginX = w * 0.12;
      const marginY = h * 0.15;
      const layerSpacing = (w - marginX * 2) / (layerCounts.length - 1);

      layerCounts.forEach((count, li) => {
        const x = marginX + li * layerSpacing;
        const totalH = h - marginY * 2;
        const step = totalH / (count + 1);
        for (let ni = 0; ni < count; ni++) {
          const y = marginY + step * (ni + 1);
          nodes.push({ x, y, layer: li, r: 3 + Math.random() * 1.5, phase: Math.random() * Math.PI * 2 });
        }
      });

      // Connect adjacent layers
      for (let li = 0; li < layerCounts.length - 1; li++) {
        const from = nodes.filter(n => n.layer === li);
        const to = nodes.filter(n => n.layer === li + 1);
        for (const a of from) {
          for (const b of to) {
            edges.push({ a, b, opacity: 0.03 + Math.random() * 0.04 });
          }
        }
      }
    }

    function spawnPulse() {
      if (edges.length === 0) return;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const speed = 0.003 + Math.random() * 0.004;
      const brightness = 0.25 + Math.random() * 0.3;
      pulses.push({ edge, t: 0, speed, brightness, trail: [] });
    }

    function spawnParticle(x, y) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        life: 1,
        decay: 0.008 + Math.random() * 0.012,
        r: 1 + Math.random() * 1.5,
      });
    }

    let time = 0;

    function draw() {
      time += 0.016;
      ctx.clearRect(0, 0, w, h);

      // Draw edges
      for (const e of edges) {
        const flicker = 0.7 + 0.3 * Math.sin(time * 1.5 + e.a.x * 0.01);
        ctx.beginPath();
        ctx.moveTo(e.a.x, e.a.y);
        ctx.lineTo(e.b.x, e.b.y);
        ctx.strokeStyle = `rgba(255,255,255,${e.opacity * flicker})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Spawn pulses — infrequent
      if (Math.random() < 0.03) spawnPulse();

      // Update + draw pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;

        const { a, b } = p.edge;
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;

        // Trail
        p.trail.push({ x, y, opacity: p.brightness });
        if (p.trail.length > 12) p.trail.shift();

        // Draw trail
        for (let j = 0; j < p.trail.length; j++) {
          const tp = p.trail[j];
          const alpha = (j / p.trail.length) * tp.opacity * 0.3;
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          ctx.fill();
        }

        // Pulse head glow
        const glowR = 6 + p.brightness * 4;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowR);
        gradient.addColorStop(0, `rgba(255,255,255,${p.brightness * 0.4})`);
        gradient.addColorStop(0.5, `rgba(255,255,255,${p.brightness * 0.08})`);
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        ctx.arc(x, y, glowR, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Spawn particles at pulse head — rare
        if (Math.random() < 0.1) spawnParticle(x, y);

        if (p.t >= 1) {
          // Small burst at destination
          for (let k = 0; k < 2; k++) spawnParticle(b.x, b.y);
          pulses.splice(i, 1);
        }
      }

      // Update + draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.life * 0.2})`;
        ctx.fill();
      }

      // Draw nodes
      for (const n of nodes) {
        const breathe = 1 + 0.12 * Math.sin(time * 1.5 + n.phase);
        const r = n.r * breathe;

        // Outer glow
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 5);
        glow.addColorStop(0, `rgba(255,255,255,${0.06 * breathe})`);
        glow.addColorStop(0.5, "rgba(255,255,255,0.01)");
        glow.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.15 * breathe})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="nn-canvas"
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
