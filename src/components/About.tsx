import FadeInSection from './FadeInSection';

export default function About() {
  return (
    <section id="about" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">About</h2>
        </FadeInSection>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <FadeInSection>
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a 3rd-year CSBS student at VBITHyd, Hyderabad, passionate about building web products fast using AI tools. I combine computer science fundamentals with business thinking to ship things that actually solve problems.
            </p>
          </FadeInSection>
          
          <FadeInSection>
            <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-white/5">
              <h3 className="text-xl font-semibold mb-6 text-white">Quick Stats</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6C63FF]"></div>
                  <span>3rd Year CSBS</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6C63FF]"></div>
                  <span>VBITHyd</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6C63FF]"></div>
                  <span>Hyderabad, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6C63FF]"></div>
                  <span>Available for freelance</span>
                </li>
              </ul>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
