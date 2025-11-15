import React, { useState, useEffect } from 'react';
import { CodcallLogo } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <CodcallLogo className="h-8 w-auto text-brand-cyan-600" />
            <span className="ml-3 text-2xl font-bold text-slate-800">Codcall</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-600 hover:text-brand-cyan-600 transition-colors">
              Features
            </a>
            <a href="#" className="text-slate-600 hover:text-brand-cyan-600 transition-colors">
              Demo
            </a>
            <a href="#" className="text-slate-600 hover:text-brand-cyan-600 transition-colors">
              Pricing
            </a>
            <a href="#" className="text-slate-600 hover:text-brand-cyan-600 transition-colors">
              Contact
            </a>
          </nav>
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://calendly.com/mustafashoukat-ai/demo-call"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-brand-cyan-500 text-white font-semibold rounded-lg shadow-md hover:bg-brand-cyan-600 transition-all transform hover:scale-105"
            >
              Get Started
            </a>
          </div>
          <div className="md:hidden">
            <button className="text-slate-600 hover:text-brand-cyan-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;