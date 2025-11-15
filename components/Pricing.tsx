import React, { useState } from 'react';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-cyan-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const pricingData: { [key: string]: { starter: number; pro: number; period: string } } = {
  monthly: { starter: 49, pro: 149, period: '/month' },
  quarterly: { starter: 135, pro: 420, period: '/quarter' },
  yearly: { starter: 499, pro: 1500, period: '/year' },
};


const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const currentPrices = pricingData[billingCycle];

  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Simple Plans That <span className="text-brand-cyan-500">Scale with You</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            From startups to enterprises, choose the right AI voice solution for your team
          </p>
        </div>

        <div className="mt-8 mb-12 flex justify-center">
          <div className="relative">
            <select
              value={billingCycle}
              onChange={(e) => setBillingCycle(e.target.value)}
              className="appearance-none w-48 text-center bg-white border border-slate-300 text-slate-700 py-3 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-cyan-500 focus:border-transparent transition"
              aria-label="Select billing cycle"
            >
              <option value="monthly">Monthly Billing</option>
              <option value="quarterly">Quarterly Billing</option>
              <option value="yearly">Yearly Billing</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Starter Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 h-full flex flex-col">
            <h3 className="text-2xl font-bold text-slate-800">Starter</h3>
            <p className="mt-2 text-slate-500">For small teams getting started with AI voice automation.</p>
            <p className="mt-6">
                <span className="text-5xl font-extrabold text-slate-900">${currentPrices.starter}</span>
                <span className="text-slate-500">{currentPrices.period}</span>
            </p>
            <ul className="mt-8 space-y-4 text-slate-600">
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Up to 500 calls/month</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Basic analytics dashboard</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Email support</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>2 AI voice agents</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Multi-language support</span></li>
            </ul>
            <div className="mt-auto pt-8">
                <a href="https://calendly.com/mustafashoukat-ai/demo-call" target="_blank" rel="noopener noreferrer" className="w-full block text-center px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-lg hover:bg-slate-200 transition-colors">Get Started</a>
            </div>
          </div>
          
          {/* Pro Plan */}
          <div className="relative bg-white p-8 rounded-2xl shadow-2xl border-2 border-brand-cyan-500 h-full flex flex-col transform lg:scale-105">
            <span className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-cyan-500 text-white text-sm font-semibold rounded-full">Most Popular</span>
            <h3 className="text-2xl font-bold text-slate-800">Pro</h3>
            <p className="mt-2 text-slate-500">For growing businesses optimizing customer engagement.</p>
            <p className="mt-6">
                <span className="text-5xl font-extrabold text-slate-900">${currentPrices.pro}</span>
                <span className="text-slate-500">{currentPrices.period}</span>
            </p>
            <ul className="mt-8 space-y-4 text-slate-600">
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Up to 5,000 calls/month</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Advanced analytics & insights</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Priority support</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>10 AI voice agents</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>CRM integrations</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Empathy detection</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Custom voice training</span></li>
            </ul>
            <div className="mt-auto pt-8">
                <a href="https://calendly.com/mustafashoukat-ai/demo-call" target="_blank" rel="noopener noreferrer" className="w-full block text-center px-6 py-3 bg-brand-cyan-500 text-white font-semibold rounded-lg shadow-md hover:bg-brand-cyan-600 transition-all">Get Started</a>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 h-full flex flex-col">
            <h3 className="text-2xl font-bold text-slate-800">Enterprise</h3>
            <p className="mt-2 text-slate-500">For large-scale operations and full customization.</p>
            <p className="mt-6">
                <span className="text-5xl font-extrabold text-slate-900">Custom</span>
            </p>
            <ul className="mt-8 space-y-4 text-slate-600">
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Unlimited calls</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Full analytics suite</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Dedicated account manager</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Unlimited AI agents</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Custom integrations</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>Advanced security</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>SLA guarantee</span></li>
                <li className="flex items-center space-x-3"><CheckIcon /> <span>White-label options</span></li>
            </ul>
            <div className="mt-auto pt-8">
                <a href="https://calendly.com/mustafashoukat-ai/demo-call" target="_blank" rel="noopener noreferrer" className="w-full block text-center px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-lg hover:bg-slate-200 transition-colors">Contact Sales</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;