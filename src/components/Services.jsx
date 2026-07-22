import React from 'react';

const allServices = [
  { title: "AI Services", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Custom RAG workflows, LLM tuning & predictive AI models." },
  { title: "Automation", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Enterprise robotic process automation & efficient pipelines." },
  { title: "SAAS Products", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Multi-tenant software architecture built for rapid scale." },
  { title: "ERP Systems", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tailored ERP solutions for resource management & operations." },
  { title: "Web Development", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. High-performance web applications using modern tech stacks." },
  { title: "App Development", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Native and cross-platform mobile apps for iOS and Android." },
  { title: "UI/UX Designing", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Human-centered design interfaces & interactive prototypes." },
  { title: "Consultation", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Strategic technical consultation for digital transformation." },
  { title: "Operations & Maintenance", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proactive monitoring, patching & cloud uptime assurance." },
  { title: "E-Commerce", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scalable online store ecosystems with headless technology." },
  { title: "Cloud Engineering", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. DevOps, Kubernetes microservices, & AWS/Azure migration." },
  { title: "Digital Marketing", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Data-backed SEO, analytics setup, and performance marketing." }
];

export default function Services() {
  return (
    <section id="services" className="py-24 w-full bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Our Core Expertise</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900">Comprehensive IT & Software Solutions</p>
          <p className="text-slate-600 mt-4 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 cursor-pointer">
          {allServices.map((service, index) => (
            <div 
              key={index} 
              className="group bg-slate-50 border border-slate-200 hover:border-blue-500 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                0{index + 1}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {service.desc}
              </p>
              <a href="#contact" className="inline-flex items-center text-xs font-bold text-blue-600 group-hover:text-blue-800 gap-1 transition-colors">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}