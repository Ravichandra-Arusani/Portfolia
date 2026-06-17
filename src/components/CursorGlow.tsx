'use client';
import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Hide entirely on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const glow = glowRef.current;
    if (!glow) return;
    glow.style.opacity = '1';

    const onMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function animate() {
      currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, 0.08);
      currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, 0.08);
      if (glow) {
        glow.style.left = `${currentRef.current.x}px`;
        glow.style.top = `${currentRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 400,
        height: 400,
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        background:
          'radial-gradient(circle, rgba(196,77,255,0.08) 0%, rgba(255,107,157,0.04) 40%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0,
        willChange: 'left, top',
      }}
    />
  );
}
