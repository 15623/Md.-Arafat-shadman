
import React from 'react';

const Timeline: React.FC = () => {
  const experiences = [
    {
      role: "Senior Frontend Engineer",
      company: "TechNova Solutions",
      period: "2021 - Present",
      desc: "Leading the development of a flagship SaaS platform used by 500k+ users. Optimizing performance and accessibility."
    },
    {
      role: "Full-stack Developer",
      company: "Pixel Perfect Agency",
      period: "2019 - 2021",
      desc: "Built scalable web applications for diverse clients in E-commerce and Healthcare sectors."
    },
    {
      role: "Junior Web Dev",
      company: "Startup Hub",
      period: "2018 - 2019",
      desc: "Started my professional journey focusing on responsive UI implementation and API integrations."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-16 text-center">Work <span className="text-primary-600">Experience</span></h2>
        <div className="relative border-l-2 border-primary-600/20 ml-4 space-y-12">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-10 group">
              <div className="absolute left-[-9px] top-1 w-4 h-4 bg-primary-600 rounded-full border-4 border-slate-50 dark:border-slate-950 ring-4 ring-primary-500/10 group-hover:scale-150 transition-transform"></div>
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm group-hover:shadow-lg transition-all">
                <span className="text-xs font-bold text-primary-600 mb-2 block">{exp.period}</span>
                <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4">{exp.company}</p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
