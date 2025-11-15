import React from 'react';
import { AudioOptimizationIcon, SmartDashboardIcon, CrossDeviceIcon, HumanCenteredIcon, RealTimeInsightsIcon } from '../constants';

interface DifferenceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const DifferenceCard: React.FC<DifferenceCardProps> = ({ icon, title, description }) => (
  <div className="bg-white/70 p-6 rounded-2xl border border-slate-200 backdrop-blur-sm">
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-brand-cyan-100 to-blue-100 rounded-xl">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <p className="mt-1 text-slate-500">{description}</p>
      </div>
    </div>
  </div>
);

const differences = [
  {
    icon: <AudioOptimizationIcon className="w-7 h-7 text-brand-cyan-600" />,
    title: 'AI-Driven Audio Optimization',
    description: 'Enjoy unmatched clarity and noise-free communication powered by advanced AI algorithms.',
  },
  {
    icon: <SmartDashboardIcon className="w-7 h-7 text-brand-cyan-600" />,
    title: 'Smart Dashboard',
    description: 'Track call history, contacts, and call quality in one clean, intuitive dashboard.',
  },
  {
    icon: <CrossDeviceIcon className="w-7 h-7 text-brand-cyan-600" />,
    title: 'Cross-Device Compatibility',
    description: 'Desktop, mobile, or tablet, Codcall works seamlessly everywhere you need it.',
  },
  {
    icon: <HumanCenteredIcon className="w-7 h-7 text-brand-cyan-600" />,
    title: 'Human-Centered Design',
    description: 'Clean, elegant, and easy to use with every interaction designed for you.',
  },
  {
    icon: <RealTimeInsightsIcon className="w-7 h-7 text-brand-cyan-600" />,
    title: 'Real-Time Insights',
    description: 'Monitor call performance and quality metrics live with actionable analytics.',
  },
];

const WhatMakesUsDifferent: React.FC = () => {
  return (
    <section id="differentiators" className="pb-20 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-12 lg:p-16 bg-gradient-to-br from-brand-cyan-50 to-blue-50 rounded-3xl shadow-inner-lg">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
              What Makes Us <span className="text-brand-cyan-500">Different</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
              Experience the Codcall advantage with features designed for excellence
            </p>
          </div>
          <div className="mt-16 grid gap-6 grid-cols-1 md:grid-cols-2">
            {differences.slice(0, 4).map((diff, index) => (
              <DifferenceCard key={index} {...diff} />
            ))}
          </div>
          <div className="mt-6 max-w-xl mx-auto">
             <DifferenceCard {...differences[4]} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatMakesUsDifferent;