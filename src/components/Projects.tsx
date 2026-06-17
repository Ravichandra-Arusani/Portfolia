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

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Selected Projects</h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <FadeInSection key={index}>
              <div
                className={`flex flex-col h-full bg-[#1a1a1a] border rounded-2xl p-8 transition-all duration-300 ${
                  project.status === 'active'
                    ? 'border-white/10 hover:border-[#6C63FF]/50 hover:shadow-[0_0_30px_rgba(108,99,255,0.15)] group'
                    : 'border-white/5 opacity-60'
                }`}
              >
                {/* Badge */}
                {project.status === 'deploying' && (
                  <span className="inline-block px-3 py-1 bg-[#6C63FF]/20 text-[#6C63FF] rounded-full text-xs font-medium w-max mb-6">
                    🚀 Deploying Soon
                  </span>
                )}

                {/* Title */}
                <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#6C63FF] transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-gray-400 bg-white/5 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Buttons pinned to bottom */}
                {project.status === 'active' && (
                  <div className="flex flex-wrap gap-3 mt-auto">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 bg-[#6C63FF] text-white rounded-lg hover:bg-[#5a52d5] transition-colors min-h-[44px]"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 border border-white/20 text-white rounded-lg hover:border-[#6C63FF]/50 hover:text-[#6C63FF] transition-colors min-h-[44px]"
                      >
                      <ExternalLink size={14} /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
