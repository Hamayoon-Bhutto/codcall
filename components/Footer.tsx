
import React from 'react';
import { CodcallLogo } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Join the Future of Intelligent Voice Communication</h2>
            <p className="mt-2 text-slate-400">Codcall is redefining how people connect — one intelligent call at a time.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
            <div className="md:col-span-1 lg:col-span-2">
                <div className="flex items-center">
                    <CodcallLogo className="h-8 w-auto text-brand-cyan-400" />
                    <span className="ml-3 text-2xl font-bold text-white">Codcall</span>
                </div>
                <p className="mt-4 text-slate-400 max-w-xs">
                    The future of voice communication — powered by AI, built for real humans.
                </p>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-white">Product</h3>
                <ul className="mt-4 space-y-3">
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Features</a></li>
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Pricing</a></li>
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Demo</a></li>
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Integrations</a></li>
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-white">Company</h3>
                <ul className="mt-4 space-y-3">
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-brand-cyan-400 transition-colors">Contact</a></li>
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-white">Contact</h3>
                <ul className="mt-4 space-y-3 text-slate-400">
                    <li className="flex items-start space-x-2"><span className="mt-1">📧</span> <span>info@codcall.software</span></li>
                    <li className="flex items-start space-x-2"><span className="mt-1">📞</span> <span>+92 312 6938208</span></li>
                    <li className="flex items-start space-x-2"><span className="mt-1">📍</span> <span>Head Office: 1606 Spruce Street, Suite 1R Philadelphia, PA 19103</span></li>
                </ul>
            </div>
        </div>
        <div className="mt-16 pt-8 border-t border-slate-700 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Codcall. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
