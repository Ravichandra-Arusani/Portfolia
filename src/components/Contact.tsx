import FadeInSection from './FadeInSection';
import { Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="pt-32 pb-8 bg-[#141414] relative flex flex-col justify-between min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-6 w-full flex-grow flex flex-col justify-center">
        <FadeInSection>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's work together</h2>
            <p className="text-xl text-gray-400">
              Available for freelance projects, collabs, and internships.
            </p>
          </div>
        </FadeInSection>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mb-20">
          <FadeInSection>
            <a 
              href="mailto:23p61a3204@vbithyd.ac.in"
              className="flex flex-col items-center gap-4 text-gray-300 hover:text-[#6C63FF] transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-white/5 group-hover:border-[#6C63FF]/30 transition-colors">
                <Mail size={28} />
              </div>
              <span className="font-medium">Email Me</span>
            </a>
          </FadeInSection>

          <FadeInSection>
            <a 
              href="https://github.com/Ravichandra-Arusani"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 text-gray-300 hover:text-[#6C63FF] transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-white/5 group-hover:border-[#6C63FF]/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              <span className="font-medium">GitHub</span>
            </a>
          </FadeInSection>

          <FadeInSection>
            <a 
              href="https://linkedin.com/in/ravichandra-arusani"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 text-gray-300 hover:text-[#6C63FF] transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-white/5 group-hover:border-[#6C63FF]/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <span className="font-medium">LinkedIn</span>
            </a>
          </FadeInSection>
        </div>
      </div>

      <div className="w-full pt-8 border-t border-white/5 text-center text-sm text-gray-500 mt-auto">
        © 2026 Ravi Arusani &middot; Built with React & AI
      </div>
    </section>
  );
}
