import React from 'react';
import { WaveIcon } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-slate-50 pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center px-4 py-1.5 bg-brand-cyan-100 text-brand-cyan-700 rounded-full text-sm font-semibold">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003 15v1a1 1 0 001 1h12a1 1 0 001-1v-1a1 1 0 00-.293-.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"></path></svg>
              AI-Powered Voice Communication
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
              Make Crystal-Clear Voice Calls <span className="text-brand-cyan-500">Directly From Your Browser</span>
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-slate-600">
              AI-powered voice communication that feels human, natural, and effortless. No downloads, no setups — just instant, secure connections that work everywhere.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="https://calendly.com/mustafashoukat-ai/demo-call" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-brand-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:bg-brand-cyan-600 transition-all transform hover:scale-105">
                Book a Demo Call
              </a>
              <a href="https://drive.google.com/file/d/1UUc9Gzk5tmP7M1d1VGNXxHi1orHOgIbX/view" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white text-slate-700 font-semibold rounded-lg border border-slate-300 hover:border-brand-cyan-500 hover:text-brand-cyan-500 transition-all transform hover:scale-105">
                Experience a Live Demo
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-500">No scripts. No waiting. Just intelligent conversations.</p>
          </div>
          <div className="relative h-[28rem] lg:h-[32rem] flex items-center justify-center">
            <img 
              src="https://images.pexels.com/photos/8867432/pexels-photo-8867432.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Customer support agent"
              className="rounded-3xl shadow-2xl object-cover w-full h-full max-w-md lg:max-w-lg relative z-10"
            />
            
            {/* Floating UI Elements */}
            <div className="absolute top-8 left-0 lg:-left-12 z-20 p-4 bg-white/50 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20">
                <p className="text-sm font-semibold text-slate-700 mb-2">Empathy Score</p>
                <div className="relative w-28 h-28">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path className="text-slate-200" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                        <path className="text-brand-cyan-500" strokeDasharray="72, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"></path>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold text-slate-800">72%</span>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 right-0 lg:-right-8 z-20 p-5 bg-white/50 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 w-80">
                <p className="text-sm font-semibold text-slate-700 mb-3">Voice Transcription</p>
                <div className="flex items-center space-x-3">
                    <img src="https://images.pexels.com/photos/846741/pexels-photo-846741.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Speaker 1" className="w-10 h-10 rounded-full object-cover" />
                    <WaveIcon className="w-24 h-6 text-brand-cyan-400" />
                </div>
                <div className="flex items-center space-x-3 mt-3">
                    <img src="https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Speaker 2" className="w-10 h-10 rounded-full object-cover" />
                    <WaveIcon className="w-32 h-6 text-slate-400" />
                </div>
                 <div className="mt-4 pt-3 border-t border-slate-300/50 flex items-center justify-between text-slate-500">
                    <span className="text-sm">Add comment</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                 </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;