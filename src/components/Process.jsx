import React from 'react';

const steps = [
  { num: "01", title: "Discovery & Strategy", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Analyzing requirements, scope definition, and architectural design." },
  { num: "02", title: "Agile Engineering", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rapid iteration, modern code practices, and continuous testing." },
  { num: "03", title: "Deployment & Scale", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Automated CI/CD pipelines, cloud orchestration, and launch." },
  { num: "04", title: "Growth & Optimization", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proactive monitoring, feature expansion, and ongoing support." }
];

export default function Process() {
  return (
    <section className="py-24 w-full bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">Our Methodology</h2>
          <p className="text-3xl font-extrabold text-white">How We Work Together</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative">
              <span className="text-4xl font-extrabold text-slate-800 absolute top-4 right-4">{step.num}</span>
              <h3 className="text-lg font-bold text-white mb-3 mt-4">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}