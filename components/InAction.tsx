
import React from 'react';

const InAction: React.FC = () => {
  return (
    <section id="demo" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            See CodAgentic Dialer in <span className="text-brand-cyan-500">Action</span>
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-slate-600">
            Watch how AI-powered agents handle calls, measure empathy, and turn every conversation into insight.
          </p>
        </div>
        <div className="mt-16">
          <div className="relative p-6 bg-gradient-to-br from-brand-cyan-50 to-blue-50 rounded-3xl shadow-lg">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden p-4 border border-slate-200">
                <div className="aspect-w-16 aspect-h-9">
                    <img 
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                        alt="Dashboard showing real-time customer support call analysis with sentiment scores and transcription." 
                        className="w-full h-full object-cover rounded-xl" 
                    />
                </div>
                <div className="p-4 text-center">
                    <h3 className="font-bold text-slate-800">Real-Time Call Analysis</h3>
                    <p className="text-slate-500 text-sm">Watch our AI analyze call sentiment, duration, and key topics as they happen.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InAction;