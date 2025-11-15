
import React from 'react';
import { VisionIcon } from '../constants';

const Vision: React.FC = () => {
  return (
    <section className="pb-20 lg:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-cyan-100 to-blue-100 rounded-2xl shadow-md">
          <VisionIcon className="w-8 h-8 text-brand-cyan-600" />
        </div>
        <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
          Our Vision
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-xl text-slate-600">
          We envision a world where technology enhances human connection, not replaces it.
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-500">
          At Codcall, we're building the bridge between AI innovation and real conversation, so you can connect meaningfully, wherever you are.
        </p>
      </div>
    </section>
  );
};

export default Vision;
