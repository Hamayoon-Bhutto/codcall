import React from 'react';

interface UseCaseCardProps {
    imageUrl: string;
    title: string;
    description: string;
}

const UseCaseCard: React.FC<UseCaseCardProps> = ({ imageUrl, title, description }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full">
        <img src={imageUrl} alt={title} className="w-full h-56 object-cover" />
        <div className="p-8">
            <h3 className="text-xl font-bold text-slate-800">{title}</h3>
            <p className="mt-2 text-slate-500">{description}</p>
        </div>
    </div>
);


const SmarterCalls: React.FC = () => {
  return (
    <section id="use-cases" className="pb-20 lg:pb-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Smarter Calls. Happier Customers. <span className="text-brand-cyan-500">Real Results.</span>
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-slate-600">
            Powerful features that transform every conversation into an opportunity
          </p>
        </div>
        <div className="mt-16 grid gap-8 grid-cols-1 md:grid-cols-2">
            <a href="https://www.fiverr.com/users/mustafamusa786/portfolio/NjhmNGVhYjcyZjU3MGMwMDAxYjk2MWFm" target="_blank" rel="noopener noreferrer" className="block">
                <UseCaseCard
                    imageUrl="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    title="AI Workflow Automation for CRM & Marketing"
                    description="Streamline customer relationships and marketing with AI-driven automation. Automate lead capture, campaigns, and follow-ups from one intuitive dashboard."
                />
            </a>
            <a href="https://www.fiverr.com/users/mustafamusa786/portfolio/NjhmYmRjYTA3MzgyOTgwMDAxNGQ2N2Ri" target="_blank" rel="noopener noreferrer" className="block">
                <UseCaseCard
                    imageUrl="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    title="Smart Healthcare Calling Assistant"
                    description="Advanced voice automation for medical appointments. Natural conversations with multilingual support, smart reminders, and HIPAA-compliant security."
                />
            </a>
        </div>
      </div>
    </section>
  );
};

export default SmarterCalls;