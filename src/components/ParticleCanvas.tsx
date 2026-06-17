'use client';
import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVy: number;
  radius: number;
  color: string;
  alpha: number;
}

const COLORS = ['#FFE66D', '#FF6B9D', '#4ECDC4'];

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 30 : 60;

    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: randomBetween(0, W),
      y: randomBetween(0, H),
      vx: 0,
      vy: -randomBetween(0.3, 0.8),
      baseVy: -randomBetween(0.3, 0.8),
      radius: randomBetween(1.5, 3),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 0.6,
    }));

    const onResize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    window.addEventListener('resize', onResize);
    canvas.addEventListener('mousemove', onMouseMove);

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
        // Mouse attraction
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const force = 0.015;
          p.vx += dx * force;
          p.vy += dy * force;
        } else {
          // Decay back toward base velocity
          p.vx *= 0.92;
          p.vy = p.vy * 0.95 + p.baseVy * 0.05;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Reset when off top
        if (p.y + p.radius < 0) {
          p.y = H + p.radius;
          p.x = randomBetween(0, W);
          p.vx = 0;
          p.vy = p.baseVy;
        }
        // Wrap horizontally
        if (p.x < -p.radius) p.x = W + p.radius;
        if (p.x > W + p.radius) p.x = -p.radius;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  );
}
