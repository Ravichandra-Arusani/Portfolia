import FadeInSection from './FadeInSection';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-6xl mx-auto px-6 w-full flex flex-col items-start justify-center text-left">
        <FadeInSection>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#6C63FF]">Ravi Arusani</span>
          </h1>
        </FadeInSection>

        <FadeInSection>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl">
            CS + Business Student &middot; Vibe Coder &middot; Building real things with AI
          </p>
        </FadeInSection>

        <FadeInSection>
          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <a
              href="#projects"
              className="px-8 py-4 bg-[#6C63FF] text-white font-medium rounded-lg hover:bg-[#5a52d5] transition-colors flex items-center justify-center min-h-[44px] min-w-[44px]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium rounded-lg hover:bg-white/5 transition-colors flex items-center justify-center min-h-[44px] min-w-[44px]"
            >
              Hire Me
            </a>
            <a
              href="/Ravi_Arusani_CV.pdf"
              download
              className="px-8 py-4 bg-transparent border border-[#6C63FF] text-[#6C63FF] font-medium rounded-lg hover:bg-[#6C63FF]/10 transition-colors flex items-center justify-center min-h-[44px] min-w-[44px]"
            >
              Download CV ↓
            </a>
            <a
              href="https://app.notion.com/p/Arusani-Ravi-Chandra-Prakash-Resume-3823133daa3c803f95b3d74ebbc56360?source=copy_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border border-[#6C63FF] text-[#6C63FF] font-medium rounded-lg hover:bg-[#6C63FF]/10 transition-colors flex items-center justify-center min-h-[44px] min-w-[44px]"
            >
              View Resume →
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
