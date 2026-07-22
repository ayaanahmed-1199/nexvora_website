import React from 'react';

export default function CTA() {
  return (
    <section id="contact" className="py-24 w-full bg-gradient-to-r from-blue-900 via-slate-900 to-cyan-950 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-5xl font-extrabold mb-6">
          Ready for Your Next Project?
        </h2>
        <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Partner with Nexvora Technologies to engineer your digital roadmap.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <input 
            type="email" 
            placeholder="Enter your corporate email" 
            className="px-6 py-4 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
          <button className="px-8 py-4 rounded-xl text-sm font-bold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-400/20">
            Request Callback
          </button>
        </div>
      </div>
    </section>
  );
}