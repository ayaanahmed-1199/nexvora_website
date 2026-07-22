import React from 'react';

const reviews = [
  {
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nexvora Technologies completely transformed our enterprise infrastructure with speed and reliability.",
    author: "Tech Director",
    company: "German Enterprise Partner"
  },
  {
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Their AI integration helped automate 40% of our daily customer operations effortlessly.",
    author: "Product Head",
    company: "European SaaS Platform"
  }
];

export default function Testimonials() {
  return (
    <section id="clients" className="py-24 w-full bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">Testimonials</h2>
          <p className="text-3xl font-extrabold text-white">What Our Clients Say</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 p-8 rounded-2xl">
              <p className="text-slate-300 italic text-sm leading-relaxed mb-6">"{rev.quote}"</p>
              <div>
                <h4 className="text-sm font-bold text-white">{rev.author}</h4>
                <p className="text-xs text-cyan-400">{rev.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}