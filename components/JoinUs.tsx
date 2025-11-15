import React from 'react';
import { JoinUsIcon } from '../constants';

const JoinUs: React.FC = () => {
  return (
    <section className="pb-20 lg:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center p-10 md:p-16 bg-gradient-to-br from-brand-cyan-50 to-blue-50 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-md mb-6">
              <JoinUsIcon className="w-8 h-8 text-brand-cyan-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
              Join Us
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
              Experience the new era of intelligent calling, simple, secure, and seamless.
            </p>
             <p className="mt-6 max-w-xl mx-auto text-slate-500">
              Start your first call today and see why professionals worldwide are choosing Codcall.
            </p>
            <div className="mt-10">
              <a href="https://calendly.com/mustafashoukat-ai/demo-call" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-brand-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:bg-brand-cyan-600 transition-all transform hover:scale-105">
                Get Started Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;