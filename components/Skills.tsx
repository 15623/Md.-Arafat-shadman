
import React from 'react';

const Skills: React.FC = () => {
  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["React 18", "TypeScript", "Tailwind CSS", "Next.js", "Redux Toolkit", "Framer Motion"]
    },
    {
      title: "Backend & Cloud",
      skills: ["Node.js", "PostgreSQL", "MongoDB", "AWS Lambda", "Google Cloud", "Docker"]
    },
    {
      title: "Tools & Others",
      skills: ["Git / GitHub", "Figma", "Gemini API", "Vercel / Netlify", "CI/CD", "Jest"]
    }
  ];

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold mb-4">Mastered <span className="text-primary-600">Technologies</span></h2>
          <p className="text-slate-600 dark:text-slate-400">Continuous learning is at the heart of my development process.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary-500 transition-colors shadow-sm">
              <h3 className="text-xl font-bold mb-6 text-primary-600">{group.title}</h3>
              <div className="space-y-4">
                {group.skills.map(skill => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
