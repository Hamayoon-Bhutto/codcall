import React from 'react';
import { QuoteIcon } from '../constants';

const testimonials = [
    {
        quote: "Our AI agents now handle 80% of support calls — faster and more empathetic than ever.",
        name: "Sarah Mitchell",
        title: "Head of Customer Success, TechFlow Inc.",
        avatar: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    },
    {
        quote: "We reduced response times by 60% after integrating Codcall Dialer.",
        name: "Michael Chen",
        title: "Operations Director, Global Connect",
        avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    },
    {
        quote: "The empathy score analytics helped us improve customer satisfaction dramatically.",
        name: "Emily Rodriguez",
        title: "VP of Customer Experience, ServicePro Solutions",
        avatar: "https://images.pexels.com/photos/3772510/pexels-photo-3772510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Trusted by Teams That Care <span className="text-brand-cyan-500">About Every Conversation</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Hear from leaders transforming customer communication with AI
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex flex-col">
                <QuoteIcon className="w-10 h-10 text-brand-cyan-200" />
                <blockquote className="mt-4 text-lg text-slate-700 flex-grow">
                    "{testimonial.quote}"
                </blockquote>
                <footer className="mt-8 flex items-center">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
                    <div className="ml-4">
                        <p className="font-bold text-slate-800">{testimonial.name}</p>
                        <p className="text-slate-500">{testimonial.title}</p>
                    </div>
                </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;