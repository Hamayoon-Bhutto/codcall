import React from 'react';
import { InstantVoiceIcon, ClarityIcon, GlobalReachIcon, PrivacyIcon, SeamlessExpIcon } from '../constants';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-brand-cyan-100 to-blue-100 rounded-xl mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800">{title}</h3>
    <p className="mt-2 text-slate-500">{description}</p>
  </div>
);

const features = [
  {
    icon: <InstantVoiceIcon className="w-8 h-8 text-brand-cyan-600" />,
    title: 'Instant Voice Connection',
    description: 'Start a call in seconds, just click and connect. No apps, no installations, no friction.',
  },
  {
    icon: <ClarityIcon className="w-8 h-8 text-brand-cyan-600" />,
    title: 'AI-Enhanced Clarity',
    description: 'Powered by smart noise reduction and echo cancellation to make every word count.',
  },
  {
    icon: <GlobalReachIcon className="w-8 h-8 text-brand-cyan-600" />,
    title: 'Global Reach',
    description: 'Communicate with clients, teams, or friends, anywhere, anytime.',
  },
  {
    icon: <PrivacyIcon className="w-8 h-8 text-brand-cyan-600" />,
    title: 'Privacy You Can Trust',
    description: 'Your conversations are encrypted end-to-end. We value your trust as much as your voice.',
  },
  {
    icon: <SeamlessExpIcon className="w-8 h-8 text-brand-cyan-600" />,
    title: 'Seamless Experience',
    description: 'A minimal, responsive interface designed for modern professionals, works beautifully on mobile and desktop.',
  },
];

const WhyChoose: React.FC = () => {
  return (
    <section id="features" className="pb-20 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Why Choose <span className="text-brand-cyan-500">Codcall?</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Five powerful reasons to trust Codcall with your voice communication needs
          </p>
        </div>
        <div className="mt-16 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {features.slice(0, 3).map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
        <div className="mt-8 grid gap-8 grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto">
           {features.slice(3).map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;