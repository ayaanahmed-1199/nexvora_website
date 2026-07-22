import React from 'react';
import project1Img from '../assets/Project1.png';
import project2Img from '../assets/Project2.png';

const projects = [
  {
    title: "Enterprise AI Workflow Platform",
    tag: "AI Services & Automation",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Streamlined business logic and reduced manual review times by 65%.",
    img: project1Img,
    version: "Live v2.4"
  },
  {
    title: "Scalable E-Commerce Engine",
    tag: "Web Development & Cloud",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Modern headless store handling high volume transaction peaks.",
    img: project2Img,
    version: "Live v1.8"
  }
];

export default function Projects() {
  return (
    <section id="portfolio" className="py-24 w-full bg-slate-900 text-white select-none">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 cursor-pointer">
              Case Studies
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white cursor-pointer">
              Featured Projects
            </p>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-4 md:mt-0 cursor-pointer hover:text-slate-200 transition-colors">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover how we helped enterprise teams digitize operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, i) => (
            <div 
              key={i} 
              className="bg-slate-950 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-semibold text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/50 cursor-pointer">
                  {proj.tag}
                </span>
                <h3 className="text-2xl font-bold text-white mt-4 mb-3 group-hover:text-cyan-400 transition-colors cursor-pointer">
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6 cursor-pointer">
                  {proj.desc}
                </p>
              </div>

              {/* Project Image Preview Container */}
              <div className="relative w-full h-52 sm:h-60 rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <img 
                  src={proj.img} 
                  alt={proj.title} 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Subtle Gradient & Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-cyan-400 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800/80">
                  <span className="truncate pr-2">{proj.title}</span>
                  <span className="text-emerald-400 font-sans text-[11px] shrink-0">● {proj.version}</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}