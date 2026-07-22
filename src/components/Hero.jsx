import React, { useState } from "react";
import logo from "../assets/Nexvora logo.png";
import { 
  Zap, 
  Database, 
  ShoppingCart, 
  Brain, 
  Globe, 
  Palette, 
  Code, 
  Smartphone 
} from "lucide-react";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-slate-950 text-white overflow-hidden flex items-center justify-center pt-28 pb-20 select-none"
    >
      {/* Interactive Cursor Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 163, 255, 0.15), transparent 80%)`,
        }}
      />

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-center">
        {/* Left Column: Hero Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold tracking-wide cursor-pointer hover:bg-blue-500/20 transition-all">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Empowering Next-Gen Enterprise Engineering
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight cursor-default">
            Apps, Web & AI. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 cursor-pointer hover:brightness-125 transition-all">
              From concept to launch.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed cursor-pointer hover:text-slate-200 transition-colors">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. We
            design, build, and scale custom software solutions.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="#contact"
              className="px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-500/25 transition-all hover:scale-105 cursor-pointer"
            >
              Start Your Project
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 rounded-xl text-base font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            >
              Explore Portfolio
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-800/80 w-full max-w-lg">
            <div className="cursor-pointer group">
              <div className="text-3xl font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                150+
              </div>
              <div className="text-xs text-slate-400 font-medium mt-1">
                Projects Delivered
              </div>
            </div>
            <div className="cursor-pointer group">
              <div className="text-3xl font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                99.8%
              </div>
              <div className="text-xs text-slate-400 font-medium mt-1">
                Client Satisfaction
              </div>
            </div>
            <div className="cursor-pointer group">
              <div className="text-3xl font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                24/7
              </div>
              <div className="text-xs text-slate-400 font-medium mt-1">
                Expert Support
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Circular Solar Orbit */}
        <div className="relative flex items-center justify-center min-h-[480px] sm:min-h-[520px] w-full">
          {/* Static Inner Orbit Ring Line */}
          <div className="absolute w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] rounded-full border border-slate-800/60 pointer-events-none" />

          {/* Static Outer Orbit Ring Line */}
          <div className="absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full border border-slate-800/80 pointer-events-none" />

          {/* Center Stationary Nexvora Badge */}
          <div className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-500 p-1 shadow-[0_0_50px_rgba(0,163,255,0.4)] flex items-center justify-center transition-transform hover:scale-110 cursor-pointer">
            <a
              href="#"
              className="flex items-center p-2 w-24 h-24 justify-center rounded-3xl bg-slate-100/90 shadow-md border border-white/20"
            >
              <img
                src={logo}
                alt="Nexvora Technologies Logo"
                className="h-24 w-auto object-contain"
              />
            </a>
          </div>

          {/* INNER CIRCULAR ORBIT RING (Rotates Clockwise) */}
          <div className="absolute w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] rounded-full animate-orbit-inner pointer-events-none flex items-center justify-center">
            {/* Inner Badge 1: Automation (Zap) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-inner">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 shadow-md flex items-center justify-center text-cyan-400 hover:border-cyan-400 hover:scale-125 transition-all scale-110">
                  <Zap className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Inner Badge 2: SaaS Platforms (Database) */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-inner">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 shadow-md flex items-center justify-center text-cyan-400 hover:border-cyan-400 hover:scale-125 transition-all scale-110">
                  <Database className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* OUTER CIRCULAR ORBIT RING (Rotates Clockwise) */}
          <div className="absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full animate-orbit-outer pointer-events-none flex items-center justify-center">
            {/* Outer Badge 1: E-Commerce (ShoppingCart) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-outer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-500 p-0.5 shadow-lg shadow-purple-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-pink-400">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Outer Badge 2: AI Services (Brain) */}
            <div className="absolute top-[24%] right-[6%] translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-outer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-cyan-400">
                    <Brain className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Outer Badge 3: Web Dev (Globe) */}
            <div className="absolute top-[20%] left-0 translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-outer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-blue-400">
                    <Globe className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Outer Badge 4: UI/UX (Palette) */}
            <div className="absolute bottom-[24%] right-[8%] translate-x-1/2 translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-outer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-fuchsia-500 to-pink-500 p-0.5 shadow-lg shadow-fuchsia-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-fuchsia-400">
                    <Palette className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Outer Badge 5: Custom Systems (Code) */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-outer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 p-0.5 shadow-lg shadow-indigo-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-indigo-400">
                    <Code className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Outer Badge 6: App Dev (Smartphone) */}
            <div className="absolute bottom-[16%] left-[6%] -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer">
              <div className="animate-counter-rotate-outer">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-400 p-0.5 shadow-lg shadow-rose-500/30 hover:scale-110 transition-transform flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-rose-400">
                    <Smartphone className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}