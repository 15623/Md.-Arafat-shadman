
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary-500/10 to-transparent blur-3xl opacity-50"></div>
      <div className="absolute -top-24 -left-24 -z-10 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl opacity-30 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-6 border border-primary-200 dark:border-primary-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Available for new opportunities
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Design <span className="gradient-text">Experiences</span> that <br />
            Matter for Users.
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            I'm Arafat, a Full-Stack Engineer specializing in high-performance web applications 
            and pixel-perfect user interfaces using React, TypeScript, and the Gemini API ecosystem.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-xl font-bold shadow-lg shadow-primary-500/25 hover:bg-primary-700 transition-all hover:-translate-y-1">
              View My Work
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
              Contact Me
            </a>
          </div>
        </div>

        <div className="mt-20 relative">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl glass p-2 lg:p-4 group">
                <img 
                    src="https://picsum.photos/seed/arafat/1200/600" 
                    alt="Work showcase" 
                    className="w-full rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
