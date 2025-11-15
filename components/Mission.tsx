
import React from 'react';
import { MissionIcon } from '../constants';

const Mission: React.FC = () => {
  return (
    <section className="pb-20 lg:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-cyan-100 to-blue-100 rounded-2xl shadow-md">
          <MissionIcon className="w-8 h-8 text-brand-cyan-600" />
        </div>
        <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
          Our Mission
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-xl text-slate-600">
          To redefine how people connect, combining simplicity, intelligence, and trust in every call.
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-500">
          We're not just building a voice-calling tool, we're crafting an experience that feels human, natural, and effortless.
        </p>
      </div>
    </section>
  );
};

export default Mission;
