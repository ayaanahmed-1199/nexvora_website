import React, { useState, useEffect } from "react";
import logo from "../assets/Nexvora logo.png";

const servicesList = [
  { title: "AI Services", desc: "Custom LLMs, RAG & Machine Learning" },
  { title: "Automation", desc: "Workflow optimization & RPA solutions" },
  { title: "SAAS Products", desc: "Scalable cloud-native applications" },
  { title: "ERP Systems", desc: "Enterprise resource planning setups" },
  { title: "Web Development", desc: "Modern React, Next.js & web platforms" },
  { title: "App Development", desc: "Cross-platform iOS & Android apps" },
  { title: "UI/UX Designing", desc: "User-centric interfaces & prototyping" },
  { title: "Consultation", desc: "Digitalization & IT strategy guidance" },
  {
    title: "Operations & Maintenance",
    desc: "24/7 Monitoring & DevOps support",
  },
  { title: "E-Commerce", desc: "Modern storefronts & online sales engines" },
  { title: "Cloud Engineering", desc: "AWS, Azure & Kubernetes architecture" },
  { title: "Digital Marketing", desc: "Data-driven growth & SEO optimization" },
];

const languages = [
  { code: "EN", name: "English" },
  { code: "DE", name: "Deutsch" },
  { code: "FR", name: "Français" },
  { code: "ES", name: "Español" },
];

export default function Navbar({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Brand Logo Image */}
        <a href="#" className="flex items-center gap-3 group">
          {/* Rounded Container Zooming on the N Graphic */}
          <a
            href="#"
            className="flex items-center p-2 rounded-xl bg-slate-100/90 shadow-md border border-white/20 hover:scale-105 transition-transform"
          >
            <img
              src={logo}
              alt="Nexvora Technologies Logo"
              className="h-8 w-auto object-contain scale-[1.5]"
            />
          </a>

          {/* Clear, Crisp Brand Name */}
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-wider text-white leading-none">
              NEXVORA
            </span>
            <span className="text-[10px] tracking-widest text-cyan-400 font-semibold mt-1">
              TECHNOLOGIES
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
          <div
            className="relative py-2 cursor-pointer"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <span className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
              Services
              <svg
                className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>

            {/* Mega Dropdown Menu */}
            {isServicesOpen && (
              <div className="absolute top-full -left-20 w-[600px] bg-white text-slate-900 rounded-2xl shadow-2xl p-6 grid grid-cols-2 gap-3 border border-slate-200">
                {servicesList.map((service, index) => (
                  <a
                    key={index}
                    href="#services"
                    className="p-3 rounded-xl hover:bg-slate-100 transition-colors group flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      •
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {service.desc}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#portfolio"
            className="hover:text-cyan-400 transition-colors"
          >
            Portfolio
          </a>
          <a href="#clients" className="hover:text-cyan-400 transition-colors">
            Our Clients
          </a>
          <a href="#blog" className="hover:text-cyan-400 transition-colors">
            Blogs
          </a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">
            About Us
          </a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">
            Contact Us
          </a>
        </nav>

        {/* Right Tools */}
        <div className="flex items-center gap-4">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="bg-slate-800 text-slate-200 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-400 cursor-pointer"
          >
            {languages.map((l) => (
              <option
                key={l.code}
                value={l.code}
                className="bg-slate-900 text-white"
              >
                {l.code} - {l.name}
              </option>
            ))}
          </select>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/25 transition-all hover:scale-105"
          >
            Book a Call
          </a>
        </div>
      </div>
    </header>
  );
}
