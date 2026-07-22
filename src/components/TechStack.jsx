import React from 'react';

const techs = [
  { category: "Frontend & Mobile", items: "React, Next.js, Tailwind CSS, React Native, Flutter" },
  { category: "Backend & Systems", items: "Node.js, Python, Go, Java, PostgreSQL, Redis" },
  { category: "AI & Data", items: "PyTorch, TensorFlow, OpenAI API, LangChain, Pinecone" },
  { category: "Cloud & DevOps", items: "AWS, Azure, Docker, Kubernetes, Terraform, CI/CD" }
];

export default function TechStack() {
  return (
    <section className="py-24 w-full bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Modern Stack</h2>
          <p className="text-3xl font-extrabold text-slate-900">Technologies We Power</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techs.map((t, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
              <h3 className="text-base font-bold text-blue-600 mb-2">{t.category}</h3>
              <p className="text-sm text-slate-700 font-medium">{t.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}