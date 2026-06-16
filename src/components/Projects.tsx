import FadeInSection from './FadeInSection';
import { ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio built with React + Tailwind, deployed on Vercel',
    tags: ['React', 'Tailwind', 'Vercel'],
    link: 'https://github.com/Ravichandra-Arusani/Portfolia',
    status: 'active'
  },
  {
    title: 'Coming Soon — Project 2',
    description: 'Currently building. Check back soon.',
    tags: [],
    link: '#',
    status: 'upcoming'
  },
  {
    title: 'Coming Soon — Project 3',
    description: 'Currently building. Check back soon.',
    tags: [],
    link: '#',
    status: 'upcoming'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Selected Projects</h2>
        </FadeInSection>
        
        <div className="grid md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <FadeInSection key={index}>
              <div 
                className={`flex flex-col h-full bg-[#1a1a1a] border rounded-2xl p-8 transition-all duration-300 ${
                  project.status === 'active' 
                    ? 'border-white/10 hover:border-[#6C63FF]/50 hover:shadow-[0_0_30px_rgba(108,99,255,0.15)] group' 
                    : 'border-white/5 opacity-50'
                }`}
              >
                {project.status === 'upcoming' && (
                  <span className="inline-block px-3 py-1 bg-white/10 text-white/70 rounded-full text-xs font-medium w-max mb-6">
                    🚧 In Progress
                  </span>
                )}
                
                <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-[#6C63FF] transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-8 flex-grow">
                  {project.description}
                </p>
                
                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium text-gray-400 bg-white/5 px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                
                {project.status === 'active' ? (
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#6C63FF] transition-colors mt-auto w-max"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                ) : (
                  <span className="inline-flex items-center text-sm font-medium text-gray-500 mt-auto">
                    Coming Soon
                  </span>
                )}
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
