import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Testimonials from './components/Testimonials';
import Innovation from './components/Innovation';
import Blog from './components/Blog';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('EN');

  return (
    <div className="w-full overflow-x-hidden bg-slate-950 font-sans text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      <Navbar lang={lang} setLang={setLang} />
      <Hero />
      <Services />
      <Process />
      <Projects />
      <TechStack />
      <Testimonials />
      <Innovation />
      <Blog />
      <CTA />
      <Footer />
    </div>
  );
}