import FadeInSection from './FadeInSection';

const BUILD_SKILLS = ['HTML', 'CSS', 'React', 'JavaScript', 'Tailwind CSS'];
const AI_TOOLS = ['Bolt.new', 'Cursor AI', 'v0.dev', 'Vercel', 'Supabase'];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-[#141414]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Skills & Tools</h2>
        </FadeInSection>
        
        <div className="grid md:grid-cols-2 gap-16">
          <FadeInSection>
            <div className="mb-8">
              <h3 className="text-xl font-medium mb-6 text-gray-400">What I build with</h3>
              <div className="flex flex-wrap gap-3">
                {BUILD_SKILLS.map(skill => (
                  <span key={skill} className="px-5 py-2.5 bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeInSection>

          <FadeInSection>
            <div>
              <h3 className="text-xl font-medium mb-6 text-gray-400">AI tools I use</h3>
              <div className="flex flex-wrap gap-3">
                {AI_TOOLS.map(tool => (
                  <span key={tool} className="px-5 py-2.5 bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/20 rounded-full text-sm font-medium">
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
