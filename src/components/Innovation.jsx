import React from 'react';

export default function Innovation() {
  return (
    <section className="py-24 w-full bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Future Proof Engineering</h2>
        <h3 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
          AI & Innovation Next Generation
        </h3>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. We build custom intelligence layers directly into existing operational backbones.
        </p>
        <div className="inline-flex items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs font-semibold text-slate-300">Ready to explore Next-Gen AI?</span>
          <a href="#contact" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-bold text-white transition-colors">
            Get Consultation
          </a>
        </div>
      </div>
    </section>
  );
}