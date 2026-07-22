import React from "react";
import logo from "../assets/Nexvora logo.png";

export default function Footer() {
  return (
    <footer
      id="about"
      className="py-16 w-full bg-slate-950 text-slate-400 border-t border-slate-800 text-xs"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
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
          <p className="leading-relaxed text-slate-500 mt-4">
            Innovate. Build. Transform. Next-generation enterprise IT software
            services engineered for European clients.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Services</h4>
          <ul className="space-y-2">
            <li>
              <a href="#services" className="hover:text-cyan-400">
                AI Services
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-cyan-400">
                SAAS & Web Dev
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-cyan-400">
                Cloud Engineering
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-cyan-400">
                Automation & ERP
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Company</h4>
          <ul className="space-y-2">
            <li>
              <a href="#about" className="hover:text-cyan-400">
                About Us
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-cyan-400">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#blog" className="hover:text-cyan-400">
                Blog & Insights
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">
            Legal & German Compliance
          </h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-cyan-400">
                Impressum
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400">
                Datenschutz (Privacy)
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-slate-600 gap-4">
        <p>© 2026 Nexvora Technologies. All rights reserved.</p>
        <p>Built for High-Scale Enterprise Performance</p>
      </div>
    </footer>
  );
}
