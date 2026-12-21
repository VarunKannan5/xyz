import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

interface BokehOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

/**
 * Full-bleed live animated futuristic background for the Contact page:
 * - Flowing 3D perspective green dot-wave field
 * - Floating glowing particles with subtle proximity connecting lines
 * - Soft out-of-focus ambient bokeh orbs
 * - Drifting atmospheric green aurora gradients
 * - Interactive grid & soft cursor spotlight
 *
 * Respects `prefers-reduced-motion` and never intercepts pointer events.
 */
export function ContactLiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let startTime = performance.now();

    // Pointer state (normalized -1..1 + pixel coords)
    const pointer = {
      active: false,
      targetX: width * 0.5,
      targetY: height * 0.5,
      x: width * 0.5,
      y: height * 0.5,
      normX: 0,
      normY: 0,
    };

    let particles: Particle[] = [];
    let bokehOrbs: BokehOrb[] = [];

    const seedEntities = () => {
      const isCompact = width < 768;
      const particleCount = isCompact ? 24 : 52;
      const bokehCount = isCompact ? 5 : 9;

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.28 - 0.05,
        radius: 0.9 + Math.random() * 1.9,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      }));

      bokehOrbs = Array.from({ length: bokehCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.12,
        radius: 6 + Math.random() * 14,
        alpha: 0.14 + Math.random() * 0.22,
      }));
    };

    const resize = () => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedEntities();
    };

    const drawWaveField = (t: number) => {
      const isCompact = width < 768;
      const cols = isCompact ? 32 : 58;
      const rows = isCompact ? 16 : 24;
      const fov = isCompact ? 420 : 620;
      const horizonY = height * (isCompact ? 0.58 : 0.52);
      const waveWidth = width * 1.65;
      const waveDepth = 880;
      const tiltX = pointer.normY * 0.12;
      const shiftX = pointer.normX * 48;

      for (let r = 0; r < rows; r++) {
        const depthNorm = r / (rows - 1); // 0 = near, 1 = far
        const z = 120 + depthNorm * waveDepth;
        const scale = fov / (fov + z);
        const depthFade = Math.pow(1 - depthNorm, 1.15);

        for (let c = 0; c < cols; c++) {
          const xNorm = c / (cols - 1) - 0.5;
          const worldX = xNorm * waveWidth - shiftX;

          // Undulating dual-sine surface ribbon
          const wave1 = Math.sin(xNorm * 6.2 + t * 0.55 + r * 0.24) * 58;
          const wave2 = Math.cos(xNorm * 3.4 - t * 0.38 + r * 0.34) * 34;
          const valley = Math.cos(xNorm * Math.PI * 1.15) * 42;
          const worldY = 120 + wave1 + wave2 + valley + tiltX * (z - 320);

          const sx = width * 0.5 + worldX * scale;
          const sy = horizonY + worldY * scale - 75;

          if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

          // Subtle crest highlight & mouse ripple glow
          const crest = Math.max(0, Math.min(1, 0.5 - (wave1 + wave2) / 140));
          let mouseBoost = 0;
          if (pointer.active && isFinePointer) {
            const mdx = sx - pointer.x;
            const mdy = sy - pointer.y;
            const distSq = mdx * mdx + mdy * mdy;
            if (distSq < 28000) {
              mouseBoost = (1 - distSq / 28000) * 0.45;
            }
          }

          const radius = Math.max(0.65, (1.1 + crest * 1.65 + mouseBoost * 1.1) * scale * 1.45);
          const alpha = Math.min(0.92, (0.09 + crest * 0.52) * depthFade + mouseBoost * depthFade);

          // Mix deep emerald to electric neon green on crests
          const red = Math.round(12 + (crest + mouseBoost) * 45);
          const green = Math.round(165 + (crest + mouseBoost) * 90);
          const blue = Math.round(14 + crest * 12);

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawBokeh = (dt: number) => {
      for (const orb of bokehOrbs) {
        if (dt > 0) {
          orb.x += orb.vx * dt;
          orb.y += orb.vy * dt;
          if (orb.x < -orb.radius * 2) orb.x = width + orb.radius * 2;
          if (orb.x > width + orb.radius * 2) orb.x = -orb.radius * 2;
          if (orb.y < -orb.radius * 2) orb.y = height + orb.radius * 2;
          if (orb.y > height + orb.radius * 2) orb.y = -orb.radius * 2;
        }

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        grad.addColorStop(0, `rgba(124, 255, 100, ${(orb.alpha * 0.9).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(57, 255, 20, ${(orb.alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawParticles = (t: number, dt: number) => {
      const linkDist = width < 768 ? 95 : 132;
      const linkDistSq = linkDist * linkDist;

      for (const p of particles) {
        if (dt > 0) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Subtle cursor deflection
          if (pointer.active && isFinePointer) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < 25600) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 160) * 0.045;
              p.x += (dx / dist) * force * dt;
              p.y += (dy / dist) * force * dt;
            }
          }

          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;
          if (p.y < -16) p.y = height + 16;
          if (p.y > height + 16) p.y = -16;
        }
      }

      // Connecting lines between nearby particles
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / linkDist;
            ctx.strokeStyle = `rgba(57, 255, 20, ${(ratio * 0.19).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Particle cores + subtle halo
      for (const p of particles) {
        const twinkle = 0.72 + Math.sin(t * 1.4 + p.phase) * 0.28;
        const alpha = p.alpha * twinkle;

        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4.2);
        halo.addColorStop(0, `rgba(124, 255, 0, ${(alpha * 0.45).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(180, 255, 145, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number, dt: number) => {
      const elapsed = (now - startTime) * 0.001;

      // Smooth cursor interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      pointer.normX = (pointer.x / Math.max(width, 1) - 0.5) * 2;
      pointer.normY = (pointer.y / Math.max(height, 1) - 0.5) * 2;

      if (gridRef.current && isFinePointer && !reducedMotion) {
        gridRef.current.style.transform = `translate3d(${(-pointer.normX * 14).toFixed(1)}px, ${(-pointer.normY * 10).toFixed(1)}px, 0)`;
      }

      if (cursorGlowRef.current && isFinePointer) {
        cursorGlowRef.current.style.transform = `translate3d(${(pointer.x - 220).toFixed(1)}px, ${(pointer.y - 220).toFixed(1)}px, 0)`;
        cursorGlowRef.current.style.opacity = pointer.active ? '1' : '0';
      }

      ctx.clearRect(0, 0, width, height);
      drawWaveField(elapsed);
      drawParticles(elapsed, dt);
      drawBokeh(dt);
    };

    let lastFrame = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(2.2, (now - lastFrame) / 16.67);
      lastFrame = now;
      renderFrame(now, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();

    if (reducedMotion) {
      // Calm static render for reduced-motion preference
      renderFrame(startTime, 0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    if (isFinePointer && !reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#080B08]"
    >
      {/* Layer 1: Fluid Atmospheric Green Aurora Waves */}
      <div
        className="contact-aurora-1 absolute -top-[18%] -left-[12%] h-[680px] w-[780px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(57, 255, 20, 0.14) 0%, rgba(0, 143, 17, 0.1) 42%, transparent 72%)',
        }}
      />
      <div
        className="contact-aurora-2 absolute top-[22%] -right-[14%] h-[640px] w-[760px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 143, 17, 0.2) 0%, rgba(57, 255, 20, 0.08) 45%, transparent 74%)',
        }}
      />
      <div
        className="contact-aurora-3 absolute -bottom-[22%] left-[18%] h-[520px] w-[900px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(57, 255, 20, 0.11) 0%, rgba(0, 100, 14, 0.09) 48%, transparent 76%)',
        }}
      />

      {/* Layer 2: Subtle Interactive Drifting Grid */}
      <div
        ref={gridRef}
        className="contact-grid-layer absolute -inset-8 will-change-transform"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(0,0,0,0.85) 20%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(0,0,0,0.85) 20%, transparent 82%)',
        }}
      />

      {/* Layer 3: Live Canvas (3D Dot Wave + Connected Particles + Bokeh Orbs) */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

      {/* Layer 4: Subtle Mouse Cursor Glow */}
      <div
        ref={cursorGlowRef}
        className="absolute top-0 left-0 h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(57, 255, 20, 0.11) 0%, rgba(0, 143, 17, 0.05) 38%, transparent 70%)',
        }}
      />

      {/* Layer 5: Deep Edge Vignette for Crisp Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 82% 76% at 50% 48%, transparent 32%, rgba(8, 11, 8, 0.72) 100%)',
        }}
      />
    </div>
  );
}
