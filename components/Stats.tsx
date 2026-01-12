
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Completed Projects', value: '120+' },
    { label: 'Satisfied Clients', value: '45' },
    { label: 'Open Source Contribs', value: '500+' },
  ];

  return (
    <section className="py-12 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-3xl lg:text-4xl font-extrabold text-primary-600 dark:text-primary-400 mb-1 group-hover:scale-110 transition-transform">{stat.value}</div>
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
