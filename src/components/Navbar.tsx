'use client';
import { useState, useEffect, useRef } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const NOTION_URL =
  'https://app.notion.com/p/Arusani-Ravi-Chandra-Prakash-Resume-3823133daa3c803f95b3d74ebbc56360?source=copy_link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(['about', 'skills', 'projects', 'contact']);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // Scroll progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Direct DOM mutation for progress bar — avoids layout recalc on state
  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.width = `${scrollProgress}%`;
    }
  }, [scrollProgress]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-4 border-b'
          : 'bg-transparent py-6'
      }`}
      style={isScrolled ? { background: 'rgba(26,26,46,0.92)', backdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.08)' } : {}}
    >
      {/* Scroll progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: -1,
          left: 0,
          height: 2,
          width: '0%',
          background: '#C44DFF',
          transition: 'width 0.1s linear',
          zIndex: 10,
        }}
        ref={progressRef}
      />

      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tight z-50 relative" style={{ color: '#E8E8F0' }}>
          Ravi Arusani
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium transition-colors"
              style={{
                color: activeSection === item.href.slice(1) ? '#FF6B9D' : 'rgba(232,232,240,0.7)',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#FF6B9D'; }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  activeSection === item.href.slice(1) ? '#FF6B9D' : 'rgba(232,232,240,0.7)';
              }}
            >
              {item.label}
            </a>
          ))}

          {/* Resume pill — filled */}
          <a
            href="/Ravi_Arusani_CV.pdf"
            download
            className="text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200 min-h-[44px] flex items-center"
            style={{
              background: 'rgba(255,107,157,0.15)',
              border: '1px solid rgba(255,107,157,0.4)',
              color: '#FF6B9D',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,107,157,0.25)';
              (e.currentTarget as HTMLAnchorElement).style.borderColor = '#FF6B9D';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,107,157,0.15)';
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,107,157,0.4)';
            }}
          >
            Resume ↓
          </a>

          {/* Notion pill — outlined */}
          <a
            href={NOTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200 min-h-[44px] flex items-center"
            style={{
              background: 'transparent',
              border: '1px solid #FF6B9D',
              color: '#FF6B9D',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,107,157,0.15)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
          >
            Notion →
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 relative p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
          style={{ color: '#E8E8F0' }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 flex flex-col items-center justify-center transition-opacity duration-300 md:hidden ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          style={{ background: '#1a1a2e' }}
        >
          <div className="flex flex-col items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-semibold transition-colors min-h-[44px] flex items-center justify-center"
                style={{ color: activeSection === item.href.slice(1) ? '#FF6B9D' : '#E8E8F0' }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/Ravi_Arusani_CV.pdf"
              download
              onClick={() => setIsOpen(false)}
              className="text-2xl font-semibold min-h-[44px] flex items-center justify-center"
              style={{ color: '#FF6B9D' }}
            >
              Resume ↓
            </a>
            <a
              href={NOTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-semibold min-h-[44px] flex items-center justify-center"
              style={{ color: '#FF6B9D' }}
            >
              View Resume (Notion)
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
