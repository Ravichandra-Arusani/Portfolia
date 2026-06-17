import FadeInSection from './FadeInSection';

const BUILD_SKILLS = ['HTML', 'CSS', 'React', 'JavaScript', 'Tailwind CSS'];
const AI_TOOLS = ['Bolt.new', 'Cursor AI', 'v0.dev', 'Vercel', 'Supabase'];

export default function Skills() {
  return (
    <section id="skills" className="py-32" style={{ background: '#16162a' }}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2
            className="text-3xl md:text-4xl font-bold mb-16"
            style={{ color: '#4ECDC4', letterSpacing: '-0.03em' }}
          >
            Skills &amp; Tools
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-16">
          <FadeInSection>
            <div className="mb-8">
              <h3 className="text-xl font-medium mb-6" style={{ color: 'rgba(232,232,240,0.55)' }}>
                What I build with
              </h3>
              <div className="flex flex-wrap gap-3">
                {BUILD_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-5 py-2.5 rounded-full text-sm font-medium"
                    style={{
                      background: 'rgba(78,205,196,0.12)',
                      border: '1px solid rgba(78,205,196,0.3)',
                      color: '#4ECDC4',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeInSection>

          <FadeInSection>
            <div>
              <h3 className="text-xl font-medium mb-6" style={{ color: 'rgba(232,232,240,0.55)' }}>
                AI tools I use
              </h3>
              <div className="flex flex-wrap gap-3">
                {AI_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="px-5 py-2.5 rounded-full text-sm font-medium"
                    style={{
                      background: 'rgba(78,205,196,0.12)',
                      border: '1px solid rgba(78,205,196,0.3)',
                      color: '#4ECDC4',
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
