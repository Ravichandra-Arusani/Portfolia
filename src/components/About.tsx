import FadeInSection from './FadeInSection';

export default function About() {
  return (
    <section id="about" className="py-32" style={{ background: '#1a1a2e' }}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-12" style={{ color: '#4ECDC4', letterSpacing: '-0.03em' }}>
            About
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <FadeInSection>
            <p className="text-lg leading-relaxed" style={{ color: '#E8E8F0' }}>
              I&apos;m a 3rd-year CSBS student at VBITHyd, Hyderabad, passionate about building web products fast using AI tools. I combine computer science fundamentals with business thinking to ship things that actually solve problems.
            </p>
          </FadeInSection>

          <FadeInSection>
            <div
              className="p-8 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <h3 className="text-xl font-semibold mb-6" style={{ color: '#E8E8F0' }}>Quick Stats</h3>
              <ul className="space-y-4" style={{ color: 'rgba(232,232,240,0.75)' }}>
                {[
                  '3rd Year CSBS',
                  'VBITHyd',
                  'Hyderabad, India',
                  'Available for freelance',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#FF6B9D' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
