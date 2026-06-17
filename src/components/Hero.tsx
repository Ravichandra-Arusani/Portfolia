'use client';
import FadeInSection from './FadeInSection';
import AmbientOrbs from './AmbientOrbs';
import ParticleCanvas from './ParticleCanvas';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const typed = useTypewriter();

  return (
    <section
      id="hero"
      style={{ position: 'relative', overflow: 'hidden' }}
      className="min-h-screen flex items-center justify-center pt-20"
    >
      {/* Layer 0 — ambient background effects */}
      <AmbientOrbs />
      <ParticleCanvas />

      {/* Layer 1 — content */}
      <div
        style={{ position: 'relative', zIndex: 1 }}
        className="max-w-6xl mx-auto px-6 w-full flex flex-col items-start justify-center text-left"
      >
        <FadeInSection>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6" style={{ letterSpacing: '-0.03em' }}>
            Hi, I&apos;m{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #FF6B9D, #C44DFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Ravi Arusani
            </span>
          </h1>
        </FadeInSection>

        <FadeInSection>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl" style={{ color: 'rgba(232,232,240,0.75)' }}>
            CS + Business Student &middot;{' '}
            <span style={{ color: '#E8E8F0' }}>{typed}</span>
            <span className="cursor-blink" aria-hidden="true">▍</span>
          </p>
        </FadeInSection>

        <FadeInSection>
          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <a
              href="#projects"
              className="px-8 py-4 font-medium rounded-lg transition-all duration-200 flex items-center justify-center min-h-[44px] min-w-[44px]"
              style={{
                background: 'linear-gradient(135deg, #FF6B9D, #C44DFF)',
                color: '#fff',
              }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 font-medium rounded-lg transition-colors flex items-center justify-center min-h-[44px] min-w-[44px]"
              style={{
                background: 'transparent',
                border: '1px solid rgba(232,232,240,0.2)',
                color: '#E8E8F0',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(232,232,240,0.05)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
            >
              Hire Me
            </a>
            <a
              href="/Ravi_Arusani_CV.pdf"
              download
              className="px-8 py-4 font-medium rounded-lg transition-all duration-200 flex items-center justify-center min-h-[44px] min-w-[44px]"
              style={{
                background: 'transparent',
                border: '1px solid #FF6B9D',
                color: '#FF6B9D',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,107,157,0.1)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
            >
              Download CV ↓
            </a>
            <a
              href="https://app.notion.com/p/Arusani-Ravi-Chandra-Prakash-Resume-3823133daa3c803f95b3d74ebbc56360?source=copy_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 font-medium rounded-lg transition-all duration-200 flex items-center justify-center min-h-[44px] min-w-[44px]"
              style={{
                background: 'transparent',
                border: '1px solid #FF6B9D',
                color: '#FF6B9D',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,107,157,0.1)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
            >
              View Resume →
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
