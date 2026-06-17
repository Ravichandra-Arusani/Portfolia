'use client';

export default function AmbientOrbs() {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}
    >
      {/* Orb 1 — Pink, top-left */}
      <div
        style={{
          position: 'absolute',
          width: 350,
          height: 350,
          top: -80,
          left: -60,
          borderRadius: '50%',
          background: '#FF6B9D',
          filter: 'blur(80px)',
          opacity: 0.25,
          animation: 'orbit1 8s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      {/* Orb 2 — Teal, top-right */}
      <div
        style={{
          position: 'absolute',
          width: 280,
          height: 280,
          top: 20,
          right: -50,
          borderRadius: '50%',
          background: '#4ECDC4',
          filter: 'blur(70px)',
          opacity: 0.2,
          animation: 'orbit2 10s ease-in-out infinite reverse',
          willChange: 'transform',
        }}
      />
      {/* Orb 3 — Lavender, bottom-center */}
      <div
        style={{
          position: 'absolute',
          width: 220,
          height: 220,
          bottom: -40,
          left: '40%',
          borderRadius: '50%',
          background: '#C44DFF',
          filter: 'blur(60px)',
          opacity: 0.2,
          animation: 'orbit3 7s ease-in-out 2s infinite',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
