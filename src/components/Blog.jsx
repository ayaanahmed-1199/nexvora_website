import React from 'react';

const posts = [
  {
    title: "Building Enterprise AI Pipelines with RAG",
    date: "July 2026",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. How modern language models scale with proprietary data."
  },
  {
    title: "Cloud Native Microservices Architecture",
    date: "June 2026",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Optimizing Kubernetes clusters for high availability."
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 w-full bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Latest Insights</h2>
          <p className="text-3xl font-extrabold text-slate-900">From the Blog</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-blue-500 transition-colors">
              <span className="text-xs text-slate-500 font-semibold">{post.date}</span>
              <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3">{post.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{post.desc}</p>
              <a href="#" className="text-xs font-bold text-blue-600 hover:underline">Read Article →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}