import React from 'react';
import { HeartIcon, ClockIcon, ChartBarIcon, SparklesIcon, CheckCircleIcon } from '../constants';

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value }) => (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
        <div className="flex justify-between items-start">
            <span className="text-slate-500">{label}</span>
            {icon}
        </div>
        <p className="text-4xl font-bold text-slate-800 mt-2">{value}</p>
    </div>
);

const RealTimeInsights: React.FC = () => {
  return (
    <section id="insights" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Real-Time Insights That <span className="text-brand-cyan-500">Power Performance</span>
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-slate-600">
            Visualize every call with actionable metrics from empathy scores to satisfaction trends
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <StatCard icon={<ClockIcon className="w-6 h-6 text-blue-500" />} label="Average Call Duration" value="03m 28s" />
            <StatCard icon={<CheckCircleIcon className="w-6 h-6 text-green-500" />} label="Customer Satisfaction" value="92%" />
            <StatCard icon={<HeartIcon className="w-6 h-6 text-pink-500" />} label="Empathy Index" value="87" />
        </div>
         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <StatCard icon={<ChartBarIcon className="w-6 h-6 text-purple-500" />} label="Calls Completed" value="1,248" />
            <StatCard icon={<SparklesIcon className="w-6 h-6 text-yellow-500" />} label="Response Time" value="1.2s" />
        </div>
        <div className="mt-16">
            <div className="bg-white rounded-2xl shadow-2xl p-4 border border-slate-200">
                 <img src="https://images.unsplash.com/photo-1560415755-bd80d06eda60?q=80&w=1974&auto=format&fit=crop" alt="Analytics Dashboard" className="rounded-xl w-full" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default RealTimeInsights;