
import React from 'react';

const Welcome: React.FC = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center px-4 py-1.5 bg-brand-cyan-100 text-brand-cyan-700 rounded-full text-sm font-semibold">
          About Codcall
        </span>
        <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
          Welcome to <span className="text-brand-cyan-500">Codcall</span>
        </h2>
        <p className="mt-4 text-xl text-slate-600">
          The future of voice communication, powered by AI, built for real humans.
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-500">
          We believe connecting should be instant, secure, and smart, not complicated or unreliable. With Codcall, you can make crystal-clear voice calls directly from your browser, no downloads or setups needed.
        </p>
      </div>
    </section>
  );
};

export default Welcome;
