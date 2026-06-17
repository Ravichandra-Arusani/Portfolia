'use client';
import { useState, useEffect } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(['about', 'skills', 'projects', 'contact']);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0f0f0f]/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tight z-50 relative text-white">
          Ravi Arusani
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-[#6C63FF] ${activeSection === item.href.slice(1) ? 'text-[#6C63FF]' : 'text-gray-300'}`}
            >
              {item.label}
            </a>
          ))}
          {/* Resume pill download button */}
          <a
            href="/Ravi_Arusani_CV.pdf"
            download
            className="text-sm font-medium px-4 py-1.5 bg-[#6C63FF]/15 border border-[#6C63FF]/40 text-[#6C63FF] rounded-full hover:bg-[#6C63FF]/25 hover:border-[#6C63FF] transition-all duration-200 min-h-[44px] flex items-center"
          >
            Resume ↓
          </a>
          {/* Notion resume pill — outlined */}
          <a
            href="https://app.notion.com/p/Arusani-Ravi-Chandra-Prakash-Resume-3823133daa3c803f95b3d74ebbc56360?source=copy_link"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-4 py-1.5 bg-transparent border border-[#6C63FF] text-[#6C63FF] rounded-full hover:bg-[#6C63FF]/15 transition-all duration-200 min-h-[44px] flex items-center"
          >
            Notion →
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 relative p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-[#0f0f0f] flex flex-col items-center justify-center transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-2xl font-semibold transition-colors min-h-[44px] flex items-center justify-center ${activeSection === item.href.slice(1) ? 'text-[#6C63FF]' : 'text-white'}`}
              >
                {item.label}
              </a>
            ))}
            {/* Resume in mobile menu */}
            <a
              href="/Ravi_Arusani_CV.pdf"
              download
              onClick={() => setIsOpen(false)}
              className="text-2xl font-semibold text-[#6C63FF] min-h-[44px] flex items-center justify-center"
            >
              Resume ↓
            </a>
            {/* Notion resume in mobile menu */}
            <a
              href="https://app.notion.com/p/Arusani-Ravi-Chandra-Prakash-Resume-3823133daa3c803f95b3d74ebbc56360?source=copy_link"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-semibold text-[#6C63FF] min-h-[44px] flex items-center justify-center"
            >
              View Resume (Notion)
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
