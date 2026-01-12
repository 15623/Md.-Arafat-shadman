
import React from 'react';

interface Project {
  title: string;
  category: string;
  image: string;
  tags: string[];
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "FinTech Dashboard Pro",
      category: "SaaS Application",
      image: "https://picsum.photos/seed/fintech/800/600",
      tags: ["React", "D3.js", "Firebase"]
    },
    {
      title: "AI Image Generator",
      category: "Generative AI",
      image: "https://picsum.photos/seed/ai-gen/800/600",
      tags: ["Gemini API", "TypeScript", "Tailwind"]
    },
    {
      title: "E-Commerce Experience",
      category: "Web Store",
      image: "https://picsum.photos/seed/shop/800/600",
      tags: ["Next.js", "Stripe", "Prisma"]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured <span className="text-primary-600">Creations</span></h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-lg">
              A selection of digital products where design meets engineering. Each project is built with performance and usability as a core priority.
            </p>
          </div>
          <button className="text-primary-600 font-bold flex items-center gap-2 group">
            View All Projects
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">{project.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-4">{project.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
