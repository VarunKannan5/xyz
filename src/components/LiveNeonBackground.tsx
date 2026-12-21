import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

interface LiveNeonBackgroundProps {
  /** Optional subtle dimming scrim over the background when scrolled into content */
  contentDimmed?: boolean;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface AmbientMote {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  zone: 'thruster' | 'globe' | 'ambient';
}

const SCENE_W = 1448;
const SCENE_H = 1086;

function createMote(zone: AmbientMote['zone']): AmbientMote {
  if (zone === 'thruster') {
    return {
      nx: 465 + Math.random() * 54,
      ny: 250 + Math.random() * 145,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(0.35 + Math.random() * 0.45),
      radius: 1.2 + Math.random() * 1.8,
      alpha: 0.35 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      zone,
    };
  }
  if (zone === 'globe') {
    const angle = Math.random() * Math.PI * 2;
    const dist = 135 + Math.random() * 55;
    return {
      nx: 1292 + Math.cos(angle) * dist,
      ny: 118 + Math.sin(angle) * dist,
      vx: -Math.sin(angle) * 0.18,
      vy: Math.cos(angle) * 0.18,
      radius: 1.1 + Math.random() * 1.6,
      alpha: 0.28 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      zone,
    };
  }
  return {
    nx: Math.random() * SCENE_W,
    ny: Math.random() * SCENE_H,
    vx: (Math.random() - 0.5) * 0.12,
    vy: -0.08 - Math.random() * 0.14,
    radius: 1 + Math.random() * 1.4,
    alpha: 0.16 + Math.random() * 0.26,
    phase: Math.random() * Math.PI * 2,
    zone,
  };
}

export function LiveNeonBackground({ contentDimmed = false }: LiveNeonBackgroundProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = !document.hidden;

    const motes: AmbientMote[] = [
      ...Array.from({ length: 12 }, () => createMote('thruster')),
      ...Array.from({ length: 10 }, () => createMote('globe')),
      ...Array.from({ length: 10 }, () => createMote('ambient')),
    ];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onVisibilityChange = () => {
      visible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!visible || width === 0 || height === 0) {
        lastTime = now;
        return;
      }

      const dt = Math.min(32, now - lastTime) / 16.6667;
      lastTime = now;

      // Match SVG preserveAspectRatio="xMidYMid slice" and CSS object-cover
      const scale = Math.max(width / SCENE_W, height / SCENE_H);
      const offsetX = (width - SCENE_W * scale) * 0.5;
      const offsetY = (height - SCENE_H * scale) * 0.5;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.phase += 0.028 * dt;

        if (m.zone === 'globe') {
          const dx = m.nx - 1292;
          const dy = m.ny - 118;
          const ang = Math.atan2(dy, dx) + 0.0022 * dt;
          const r = Math.hypot(dx, dy);
          m.nx = 1292 + Math.cos(ang) * r;
          m.ny = 118 + Math.sin(ang) * r;
        } else {
          m.nx += m.vx * dt;
          m.ny += m.vy * dt;
          if (m.zone === 'thruster' && m.ny < 175) {
            m.nx = 465 + Math.random() * 54;
            m.ny = 385;
          } else if (m.zone === 'ambient' && (m.ny < -20 || m.nx < -20 || m.nx > SCENE_W + 20)) {
            m.nx = Math.random() * SCENE_W;
            m.ny = SCENE_H + 10;
          }
        }

        const sx = offsetX + m.nx * scale;
        const sy = offsetY + m.ny * scale;
        if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) continue;

        const twinkle = 0.55 + 0.45 * Math.sin(m.phase);
        const alpha = m.alpha * twinkle;
        const rPx = m.radius * Math.max(0.85, scale * 0.9);

        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, rPx * 4.2);
        if (isLight) {
          grad.addColorStop(0, `rgba(57, 255, 20, ${Math.min(0.85, alpha * 1.1).toFixed(3)})`);
          grad.addColorStop(0.4, `rgba(0, 143, 17, ${(alpha * 0.65).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(0, 143, 17, 0)');
        } else {
          grad.addColorStop(0, `rgba(124, 255, 0, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(57, 255, 20, ${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(0, 143, 17, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, rPx * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion, isLight]);

  const primaryStroke = isLight ? '#008F11' : '#39FF14';
  const brightStroke = isLight ? '#39FF14' : '#7CFF00';
  const outerStroke = isLight ? '#008F11' : '#008F11';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-page)] transition-colors duration-300"
      style={{ transform: 'translate3d(0, 0, 0)' }}
    >
      {/* Preserved Original Futuristic Isometric Background */}
      <img
        src="/images/services-bg.jpg"
        alt=""
        decoding="async"
        className="h-full w-full select-none object-cover object-center transition-[filter] duration-300"
        style={
          isLight
            ? {
                filter: 'invert(0.95) hue-rotate(180deg) contrast(0.9) brightness(1.06) saturate(1.12)',
              }
            : undefined
        }
      />

      {/* Light-mode warm paper wash to settle inverted blacks cleanly into #F5F5F0 */}
      {isLight && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            backgroundColor: '#F5F5F0',
            mixBlendMode: 'multiply',
            opacity: 0.94,
          }}
        />
      )}

      {/* Separate Synchronized SVG Live-Wallpaper Neon Layer (1448x1086 slice-matched) */}
      <svg
        viewBox="0 0 1448 1086"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ mixBlendMode: isLight ? 'normal' : 'screen' }}
      >
        <defs>
          {/* Multi-layer optical neon filters */}
          <filter id="neon-aura-wide" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" result="blurWide" />
            <feMerge>
              <feMergeNode in="blurWide" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="neon-core-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.4" result="blurTight" />
            <feMerge>
              <feMergeNode in="blurTight" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="particle-bloom" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="4" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Breathing ambient radial depth glows */}
          <radialGradient id="halo-primary" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={brightStroke} stopOpacity={isLight ? '0.2' : '0.42'} />
            <stop offset="42%" stopColor="#39FF14" stopOpacity={isLight ? '0.12' : '0.2'} />
            <stop offset="72%" stopColor="#008F11" stopOpacity={isLight ? '0.05' : '0.08'} />
            <stop offset="100%" stopColor="#008F11" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="halo-deep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={primaryStroke} stopOpacity={isLight ? '0.16' : '0.34'} />
            <stop offset="50%" stopColor="#008F11" stopOpacity={isLight ? '0.06' : '0.14'} />
            <stop offset="100%" stopColor="#008F11" stopOpacity="0" />
          </radialGradient>

          {/* Exact Scene Outline Paths for stroke & particle reuse */}
          <path id="path-top-wave-left" d="M -16 135 L 53 66 L 80 66 L 156 -10" />
          <path id="path-top-wave-mid" d="M 222 -8 L 250 50 L 345 50 L 404 -8" />
          <path id="path-top-wave-right" d="M 946 -6 L 820 120 L 590 120" />
          <path
            id="path-top-harmonic"
            d="M -10 88 Q 145 28 295 54 T 625 46 T 960 66"
          />

          <path
            id="path-bottom-wave-left"
            d="M 186 1094 L 270 1022 L 545 1022 L 565 1006 L 655 1006 L 712 1063"
          />
          <path
            id="path-bottom-wave-right"
            d="M 1156 1094 L 1235 1015 L 1260 1012 L 1298 945 L 1345 1056 L 1398 1056 L 1458 998"
          />
          <path id="path-bottom-left-arc" d="M -6 925 C 65 942 128 994 170 1092" />

          <path
            id="path-platform-inner"
            d="M 285 388 L 492 270 L 705 388 L 492 508 Z"
          />
          <path
            id="path-platform-outer"
            d="M 52 438 L 452 212 L 840 268 L 972 432 L 530 660 L 52 480 Z"
          />
          <path
            id="path-launch-ring"
            d="M 400 390 A 92 48 0 1 0 584 390 A 92 48 0 1 0 400 390"
          />
          <path
            id="path-right-panel"
            d="M 1219 368 L 1421 317 L 1452 496 L 1239 449 Z"
          />
          <path
            id="path-globe-orbit"
            d="M 1126 118 A 166 166 0 1 0 1458 118 A 166 166 0 1 0 1126 118"
          />
        </defs>

        {/* 1. Breathing Ambient Depth Halos */}
        <g className="neon-breathe-glow" style={{ transformOrigin: '492px 390px' }}>
          <ellipse cx="492" cy="390" rx="220" ry="135" fill="url(#halo-primary)" />
        </g>
        <g
          className="neon-breathe-glow"
          style={{ transformOrigin: '1292px 118px', animationDelay: '-2.2s' }}
        >
          <circle cx="1292" cy="118" r="215" fill="url(#halo-primary)" />
        </g>
        <g
          className="neon-breathe-glow"
          style={{ transformOrigin: '1335px 408px', animationDelay: '-4.1s' }}
        >
          <ellipse cx="1335" cy="408" rx="150" ry="110" fill="url(#halo-deep)" />
        </g>
        <g
          className="neon-breathe-glow"
          style={{ transformOrigin: '45px 1030px', animationDelay: '-1.4s' }}
        >
          <circle cx="45" cy="1030" r="195" fill="url(#halo-deep)" />
        </g>

        {/* 2. Top & Bottom Continuous Flowing Neon Waves */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Outer depth layer */}
          <g
            stroke={outerStroke}
            strokeWidth="6"
            opacity={isLight ? '0.2' : '0.45'}
            filter="url(#neon-aura-wide)"
          >
            <use href="#path-top-wave-left" />
            <use href="#path-top-wave-mid" />
            <use href="#path-bottom-wave-left" />
            <use href="#path-bottom-wave-right" />
            <use href="#path-bottom-left-arc" />
          </g>

          {/* Subtle ambient harmonic wave */}
          <use
            href="#path-top-harmonic"
            stroke={primaryStroke}
            strokeWidth="1.2"
            strokeDasharray="18 28 6 22"
            opacity={isLight ? '0.28' : '0.24'}
            className="neon-flow-line-reverse"
          />

          {/* Flowing primary neon-green electrical current */}
          <g
            stroke={primaryStroke}
            strokeWidth="2.1"
            strokeDasharray="48 22 14 22"
            opacity={isLight ? '0.8' : '0.88'}
            filter="url(#neon-core-glow)"
            className="neon-flow-line"
          >
            <use href="#path-top-wave-left" />
            <use href="#path-top-wave-mid" />
            <use href="#path-top-wave-right" opacity="0.45" />
            <use href="#path-bottom-wave-left" />
            <use href="#path-bottom-wave-right" />
            <use href="#path-bottom-left-arc" />
          </g>

          {/* High-luminance inner filament */}
          <g
            stroke={brightStroke}
            strokeWidth="1.15"
            strokeDasharray="20 55"
            opacity="0.92"
            className="neon-flow-line-fast"
          >
            <use href="#path-top-wave-left" />
            <use href="#path-top-wave-mid" />
            <use href="#path-bottom-wave-left" />
            <use href="#path-bottom-wave-right" />
          </g>

          {/* Occasional smooth light sweeps along top & bottom borders */}
          <g
            stroke={brightStroke}
            strokeWidth="3.2"
            strokeDasharray="110 1700"
            filter="url(#neon-core-glow)"
            className="neon-sweep-beam"
          >
            <use href="#path-top-wave-left" />
            <use href="#path-bottom-wave-left" />
            <use href="#path-bottom-wave-right" />
          </g>
        </g>

        {/* 3. Central Technology Platform Borders & Rocket Launch Ring */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g
            stroke={outerStroke}
            strokeWidth="5.5"
            opacity={isLight ? '0.2' : '0.4'}
            filter="url(#neon-aura-wide)"
          >
            <use href="#path-platform-inner" />
            <ellipse cx="492" cy="390" rx="68" ry="36" />
            <ellipse cx="492" cy="390" rx="92" ry="48" />
          </g>

          {/* Outer isometric wing perimeter */}
          <use
            href="#path-platform-outer"
            stroke={outerStroke}
            strokeWidth="1.6"
            strokeDasharray="36 18"
            opacity={isLight ? '0.35' : '0.5'}
            className="neon-flow-line-reverse"
          />
          <use
            href="#path-platform-outer"
            stroke={primaryStroke}
            strokeWidth="1.5"
            strokeDasharray="18 66"
            opacity="0.72"
            filter="url(#neon-core-glow)"
            className="neon-flow-line"
          />

          {/* Inner central platform diamond */}
          <use
            href="#path-platform-inner"
            stroke={primaryStroke}
            strokeWidth="2.1"
            strokeDasharray="42 20 12 20"
            opacity="0.86"
            filter="url(#neon-core-glow)"
            className="neon-flow-line"
          />

          {/* Central launch pad energy rings */}
          <ellipse
            cx="492"
            cy="390"
            rx="92"
            ry="48"
            stroke={primaryStroke}
            strokeWidth="2"
            strokeDasharray="24 14 8 14"
            opacity="0.85"
            filter="url(#neon-core-glow)"
            className="neon-flow-line"
          />
          <ellipse
            cx="492"
            cy="390"
            rx="68"
            ry="36"
            stroke={brightStroke}
            strokeWidth="1.8"
            strokeDasharray="18 12"
            opacity="0.92"
            className="neon-flow-line-reverse"
          />

          {/* Platform light sweep */}
          <use
            href="#path-platform-inner"
            stroke={brightStroke}
            strokeWidth="3.4"
            strokeDasharray="95 1500"
            filter="url(#neon-core-glow)"
            className="neon-sweep-beam-delayed"
          />

          {/* Bottom-right small radar ring beside bottom laptop */}
          <g className="neon-pulse-outline">
            <ellipse
              cx="921"
              cy="1005"
              rx="25"
              ry="12"
              stroke={primaryStroke}
              strokeWidth="1.5"
              filter="url(#neon-core-glow)"
            />
            <ellipse
              cx="921"
              cy="1005"
              rx="13"
              ry="6"
              stroke={brightStroke}
              strokeWidth="1.2"
            />
          </g>
        </g>

        {/* 4. Futuristic Globe Slow Rotating Orbital Rings (1292, 118) */}
        <g fill="none">
          {/* Intersecting left orbital halo */}
          <circle
            cx="1100"
            cy="74"
            r="104"
            stroke={primaryStroke}
            strokeWidth="1.5"
            strokeDasharray="34 18 10 22"
            opacity="0.55"
            filter="url(#neon-core-glow)"
            className="neon-orbit-ccw"
          />

          {/* Primary globe perimeter rotating energy */}
          <g className="neon-orbit-cw">
            <circle
              cx="1292"
              cy="118"
              r="156"
              stroke={outerStroke}
              strokeWidth="5"
              opacity={isLight ? '0.2' : '0.4'}
              filter="url(#neon-aura-wide)"
            />
            <circle
              cx="1292"
              cy="118"
              r="156"
              stroke={primaryStroke}
              strokeWidth="2"
              strokeDasharray="78 24 22 24 46 24"
              opacity="0.9"
              filter="url(#neon-core-glow)"
            />
            <circle
              cx="1292"
              cy="118"
              r="156"
              stroke={brightStroke}
              strokeWidth="1.2"
              strokeDasharray="24 140"
              opacity="0.95"
            />
          </g>

          {/* Outer counter-rotating orbital telemetry ring */}
          <g className="neon-orbit-ccw">
            <circle
              cx="1292"
              cy="118"
              r="172"
              stroke={primaryStroke}
              strokeWidth="1.2"
              strokeDasharray="8 16 40 20"
              opacity="0.58"
            />
            <circle cx="1464" cy="118" r="3.2" fill={brightStroke} filter="url(#particle-bloom)" />
            <circle cx="1120" cy="118" r="2.6" fill={primaryStroke} filter="url(#particle-bloom)" />
          </g>
        </g>

        {/* 5. Floating Right-Side Panel Subtle Neon Pulse */}
        <g fill="none" strokeLinejoin="round">
          <use
            href="#path-right-panel"
            stroke={outerStroke}
            strokeWidth="7"
            opacity={isLight ? '0.22' : '0.5'}
            filter="url(#neon-aura-wide)"
            className="neon-pulse-outline"
          />
          <use
            href="#path-right-panel"
            stroke={primaryStroke}
            strokeWidth="2.1"
            opacity="0.88"
            filter="url(#neon-core-glow)"
            className="neon-pulse-outline"
          />
          <use
            href="#path-right-panel"
            stroke={brightStroke}
            strokeWidth="2.6"
            strokeDasharray="80 1400"
            filter="url(#neon-core-glow)"
            className="neon-sweep-beam"
          />
        </g>

        {/* 6. Moving Light Particles Along Outline Paths (Zero React Re-renders) */}
        {!reducedMotion && (
          <g>
            {/* Top wave particles */}
            <circle r="3.6" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="5.5s" repeatCount="indefinite" rotate="auto">
                <mpath href="#path-top-wave-left" />
              </animateMotion>
            </circle>
            <circle r="3" fill={primaryStroke} filter="url(#particle-bloom)">
              <animateMotion dur="6.2s" begin="1.4s" repeatCount="indefinite">
                <mpath href="#path-top-wave-mid" />
              </animateMotion>
            </circle>

            {/* Bottom wave particles */}
            <circle r="3.4" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="7.2s" repeatCount="indefinite">
                <mpath href="#path-bottom-wave-left" />
              </animateMotion>
            </circle>
            <circle r="3.4" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="6.8s" begin="2.1s" repeatCount="indefinite">
                <mpath href="#path-bottom-wave-right" />
              </animateMotion>
            </circle>
            <circle r="3" fill={primaryStroke} filter="url(#particle-bloom)">
              <animateMotion dur="5.8s" repeatCount="indefinite">
                <mpath href="#path-bottom-left-arc" />
              </animateMotion>
            </circle>

            {/* Central platform orbital particles */}
            <circle r="3.5" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="9s" repeatCount="indefinite">
                <mpath href="#path-platform-inner" />
              </animateMotion>
            </circle>
            <circle r="3" fill={primaryStroke} filter="url(#particle-bloom)">
              <animateMotion dur="14s" begin="3s" repeatCount="indefinite">
                <mpath href="#path-platform-outer" />
              </animateMotion>
            </circle>
            <circle r="3.2" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="4.6s" repeatCount="indefinite">
                <mpath href="#path-launch-ring" />
              </animateMotion>
            </circle>

            {/* Floating right panel particle */}
            <circle r="3" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="8.4s" repeatCount="indefinite">
                <mpath href="#path-right-panel" />
              </animateMotion>
            </circle>

            {/* Globe orbital spark */}
            <circle r="3.6" fill={brightStroke} filter="url(#particle-bloom)">
              <animateMotion dur="11s" repeatCount="indefinite">
                <mpath href="#path-globe-orbit" />
              </animateMotion>
            </circle>
          </g>
        )}
      </svg>

      {/* Lightweight GPU-blended Canvas2D Atmospheric Sparks */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ pointerEvents: 'none' }}
        />
      )}

      {/* Subtle Readability Gradient Scrim */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: 'var(--svc-scrim)',
          opacity: contentDimmed ? 0.96 : 0.72,
        }}
      />
    </div>
  );
}
