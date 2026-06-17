'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import FadeInSection from './FadeInSection';
import { ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  status: 'active' | 'deploying';
  liveLink?: string;
  githubLink?: string;
}

const PROJECTS: Project[] = [
  {
    title: 'Campus Compass',
    description: 'Smart campus navigation app with real-time classroom availability for college students.',
    tags: ['JavaScript', 'Vercel'],
    status: 'active',
    liveLink: 'https://campus-compass-two-rho.vercel.app/',
    githubLink: 'https://github.com/Ravichandra-Arusani/Campus-Compass',
  },
  {
    title: 'YDFA — Event Planner',
    description: 'A customized website for colonies, groups and associations to plan and manage events together.',
    tags: ['HTML', 'CSS'],
    status: 'active',
    githubLink: 'https://github.com/Ravichandra-Arusani/YDFA',
  },
  {
    title: 'Context Carry',
    description: 'A context-aware web app that carries conversation history and state seamlessly across sessions.',
    tags: ['HTML'],
    status: 'active',
    liveLink: 'https://context-gamma-six.vercel.app',
    githubLink: 'https://github.com/Ravichandra-Arusani/Context-',
  },
  {
    title: 'Startup Success Predictor',
    description: 'AI-powered tool that predicts startup viability based on market size, competition, and business model inputs.',
    tags: ['Python', 'AI'],
    status: 'active',
    githubLink: 'https://github.com/Ravichandra-Arusani/Startup-ravi',
  },
];

// Holographic tilt card — 3D effect on mousemove, disabled on touch
function TiltCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const isTouchDevice = useRef(false);

  useEffect(() => {
    isTouchDevice.current = window.matchMedia('(hover: none)').matches;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice.current) return;
    const card = cardRef.current;
    const overlay = overlayRef.current;
    if (!card || !overlay) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Holographic sheen — gradient follows cursor
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    overlay.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,107,157,0.18) 0%, rgba(78,205,196,0.12) 40%, rgba(196,77,255,0.08) 70%, transparent 100%)`;
    overlay.style.opacity = '1';
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    const overlay = overlayRef.current;
    if (!card || !overlay) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    card.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    overlay.style.opacity = '0';
    // Remove transition after reset
    setTimeout(() => {
      if (card) card.style.transition = '';
    }, 500);
  }, []);

  const isActive = project.status === 'active';

  return (
    <div
      ref={cardRef}
      onMouseMove={isActive ? handleMouseMove : undefined}
      onMouseLeave={isActive ? handleMouseLeave : undefined}
      className="flex flex-col h-full rounded-2xl p-8 relative"
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: isActive ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(255,255,255,0.04)',
        opacity: isActive ? 1 : 0.6,
        willChange: 'transform',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Holographic overlay */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 0.3s ease',
          zIndex: 0,
        }}
      />

      {/* Card content — above overlay */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Badge */}
        {project.status === 'deploying' && (
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium w-max mb-6"
            style={{ background: 'rgba(255,230,109,0.15)', color: '#FFE66D' }}
          >
            🚀 Deploying Soon
          </span>
        )}

        {/* Title */}
        <h3
          className="text-xl font-semibold mb-4 transition-colors duration-200"
          style={{ color: '#E8E8F0' }}
          onMouseEnter={(e) => isActive && ((e.currentTarget as HTMLElement).style.color = '#FF6B9D')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#E8E8F0')}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="mb-6 flex-grow leading-relaxed" style={{ color: 'rgba(232,232,240,0.6)' }}>
          {project.description}
        </p>

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-md"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(232,232,240,0.55)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Buttons */}
        {project.status === 'active' && (
          <div className="flex flex-wrap gap-3 mt-auto">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg transition-all duration-200 min-h-[44px]"
                style={{ background: '#FFE66D', color: '#1a1a2e' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#f5d800'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = '#FFE66D'; }}
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg transition-all duration-200 min-h-[44px]"
                style={{ border: '1px solid rgba(232,232,240,0.2)', color: '#E8E8F0', background: 'transparent' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#FF6B9D';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#FF6B9D';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(232,232,240,0.2)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#E8E8F0';
                }}
              >
                <ExternalLink size={14} /> GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32" style={{ background: '#1a1a2e' }}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2
            className="text-3xl md:text-4xl font-bold mb-16"
            style={{ color: '#4ECDC4', letterSpacing: '-0.03em' }}
          >
            Selected Projects
          </h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <FadeInSection key={index}>
              <TiltCard project={project} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
