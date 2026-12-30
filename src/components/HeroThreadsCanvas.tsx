import React, { useEffect, useRef } from 'react';

interface HeroThreadsCanvasProps {
  /** Container ref used to observe viewport visibility and pointer position */
  containerRef: React.RefObject<HTMLElement | null>;
}

interface Particle {
  xNorm: number;
  yNorm: number;
  r: number;
  speedX: number;
  speedY: number;
  phase: number;
  isLime: boolean;
}

const PARTICLES: Particle[] = [
  { xNorm: 0.62, yNorm: 0.24, r: 1.8, speedX: 0.004, speedY: -0.006, phase: 0.2, isLime: true },
  { xNorm: 0.91, yNorm: 0.19, r: 2.0, speedX: -0.005, speedY: 0.004, phase: 1.4, isLime: true },
  { xNorm: 0.54, yNorm: 0.72, r: 1.6, speedX: 0.003, speedY: -0.004, phase: 2.5, isLime: true },
  { xNorm: 0.47, yNorm: 0.66, r: 1.5, speedX: 0.005, speedY: 0.003, phase: 3.1, isLime: true },
  { xNorm: 0.84, yNorm: 0.44, r: 1.2, speedX: -0.004, speedY: -0.003, phase: 4.0, isLime: false },
  { xNorm: 0.72, yNorm: 0.14, r: 1.4, speedX: 0.002, speedY: 0.005, phase: 0.8, isLime: false },
  { xNorm: 0.36, yNorm: 0.82, r: 1.2, speedX: 0.003, speedY: -0.002, phase: 2.1, isLime: false },
  { xNorm: 0.14, yNorm: 0.31, r: 1.1, speedX: 0.002, speedY: 0.003, phase: 5.0, isLime: false },
  { xNorm: 0.88, yNorm: 0.78, r: 1.5, speedX: -0.003, speedY: -0.003, phase: 1.9, isLime: true },
  { xNorm: 0.58, yNorm: 0.48, r: 1.1, speedX: -0.002, speedY: 0.004, phase: 3.7, isLime: false },
];

const HeroThreadsCanvas: React.FC<HeroThreadsCanvasProps> = ({ containerRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    // Spring state for cursor position (natural wobble / overshoot)
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (isTouchDevice || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = nx;
        pointer.y = ny;
      }
      pointer.targetX = nx;
      pointer.targetY = ny;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const drawRibbon = (
      t: number,
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      rotation: number,
      phaseOffset: number,
      strokeStyle: string,
      lineWidth: number,
      wobbleAmp: number
    ) => {
      const segments = 96;
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);

      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const wave =
          Math.sin(theta * 3 + t * 0.45 + phaseOffset) * wobbleAmp +
          Math.cos(theta * 2 - t * 0.3 + phaseOffset * 0.7) * (wobbleAmp * 0.55);

        const lx = (rx + wave) * Math.cos(theta);
        const ly = (ry + wave * 0.75) * Math.sin(theta);

        let px = cx + lx * cosR - ly * sinR;
        let py = cy + lx * sinR + ly * cosR;

        // Subtle cursor repulsion/bend when pointer is active
        if (pointer.active && !isTouchDevice && !prefersReducedMotion) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = 190;
          if (dist < radius && dist > 0.001) {
            const influence = Math.pow(1 - dist / radius, 2);
            const push = influence * 34;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const drawFlowingStrand = (
      t: number,
      yBase: number,
      amplitude: number,
      freq: number,
      speed: number,
      strokeStyle: string,
      lineWidth: number
    ) => {
      const steps = 64;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        let px = u * width;
        let py =
          yBase +
          Math.sin(u * Math.PI * freq + t * speed) * amplitude +
          Math.cos(u * Math.PI * (freq * 0.5) - t * speed * 0.65) * (amplitude * 0.4);

        if (pointer.active && !isTouchDevice && !prefersReducedMotion) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = 170;
          if (dist < radius && dist > 0.001) {
            const influence = Math.pow(1 - dist / radius, 2);
            py += (dy / dist) * influence * 28;
            px += (dx / dist) * influence * 10;
          }
        }

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const renderFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      // Update spring-damped pointer
      if (pointer.active) {
        const stiffness = 0.085;
        const damping = 0.78;
        pointer.vx = (pointer.vx + (pointer.targetX - pointer.x) * stiffness) * damping;
        pointer.vy = (pointer.vy + (pointer.targetY - pointer.y) * stiffness) * damping;
        pointer.x += pointer.vx;
        pointer.y += pointer.vy;
      }

      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      // Orbit anchor aligns with the portrait on the right
      const orbitCx = isCompact ? width * 0.5 : width * 0.73;
      const orbitCy = isCompact ? height * 0.66 : height * 0.56;
      const baseScale = isCompact ? Math.min(width, height) * 0.44 : Math.min(width * 0.25, height * 0.38);

      // Woven organic threads orbiting the portrait (Pathloom motif)
      drawRibbon(
        elapsed,
        orbitCx,
        orbitCy,
        baseScale * 1.18,
        baseScale * 0.62,
        -0.46 + Math.sin(elapsed * 0.18) * 0.04,
        0,
        'rgba(186, 248, 91, 0.42)',
        1.1,
        12
      );

      drawRibbon(
        elapsed,
        orbitCx + 8,
        orbitCy + 10,
        baseScale * 1.32,
        baseScale * 0.48,
        -0.28 + Math.cos(elapsed * 0.15) * 0.05,
        2.1,
        'rgba(186, 248, 91, 0.18)',
        0.9,
        15
      );

      drawRibbon(
        elapsed,
        orbitCx - 12,
        orbitCy + 6,
        baseScale * 0.98,
        baseScale * 0.76,
        0.35 + Math.sin(elapsed * 0.12) * 0.03,
        4.3,
        'rgba(238, 239, 233, 0.1)',
        0.8,
        9
      );

      // Subtle horizontal woven path strands in lower hero
      drawFlowingStrand(
        elapsed,
        height * 0.78,
        isCompact ? 14 : 26,
        2.6,
        0.32,
        'rgba(186, 248, 91, 0.1)',
        0.8
      );
      drawFlowingStrand(
        elapsed + 3.2,
        height * 0.84,
        isCompact ? 10 : 18,
        2.1,
        0.24,
        'rgba(238, 239, 233, 0.055)',
        0.7
      );

      // Delicate floating particles
      for (const p of PARTICLES) {
        const px =
          ((p.xNorm + Math.sin(elapsed * 0.35 + p.phase) * p.speedX * 4) % 1) * width;
        const py =
          ((p.yNorm + Math.cos(elapsed * 0.28 + p.phase) * p.speedY * 4) % 1) * height;
        const alpha = 0.28 + 0.32 * Math.sin(elapsed * 1.1 + p.phase);

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isLime
          ? `rgba(186, 248, 91, ${alpha})`
          : `rgba(238, 239, 233, ${alpha * 0.45})`;
        ctx.fill();
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    // Pause animation when hero leaves viewport
    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible !== isVisible) {
          isVisible = nextVisible;
          if (isVisible && !prefersReducedMotion) {
            startTime = performance.now();
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(renderFrame);
          } else {
            cancelAnimationFrame(rafId);
          }
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(container);
    window.addEventListener('resize', resize, { passive: true });
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Initial render
    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
};

export default HeroThreadsCanvas;
