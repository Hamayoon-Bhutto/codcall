
import React, { useState } from 'react';

const faqData = [
    {
        question: "What is an AI Voice Agent?",
        answer: "An AI Voice Agent is an automated conversational program powered by artificial intelligence. It can understand and respond to human speech, handle customer inquiries, book appointments, and perform other tasks over the phone, all without human intervention."
    },
    {
        question: "How quickly can I set up the voice agent?",
        answer: "Setup is incredibly fast. With Codcall, you can configure and deploy a fully functional AI voice agent in under 5 minutes. No coding or technical expertise is required. Just follow our simple setup wizard."
    },
    {
        question: "Can the AI handle multiple languages?",
        answer: "Yes, our AI voice agents support multiple languages and accents. You can configure your agent to communicate fluently with a global audience, providing a more personalized and accessible customer experience."
    },
    {
        question: "What happens if the AI can't answer a question?",
        answer: "If the AI encounters a query it cannot resolve, it can be configured to seamlessly escalate the call to a live human agent. This ensures that your customers always receive the help they need without frustration."
    },
    {
        question: "Is my customer data secure?",
        answer: "Absolutely. Security is our top priority. All conversations are end-to-end encrypted, and our platform is compliant with major data protection regulations like GDPR and HIPAA to ensure your data and your customers' data is always safe."
    },
    {
        question: "Can I customize the voice and personality?",
        answer: "Yes, you have full control over the AI's voice, tone, and personality. You can choose from a library of voices or even clone a specific voice to perfectly match your brand's identity and create a consistent customer experience."
    }
];

const FaqItem: React.FC<{ item: { question: string, answer: string }, isOpen: boolean, onClick: () => void }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200">
            <button onClick={onClick} className="w-full text-left flex justify-between items-center py-5">
                <span className="text-lg font-medium text-slate-800">{item.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <p className="pb-5 text-slate-600">{item.answer}</p>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 lg:py-28">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                        Got questions? We've got answers.
                    </p>
                </div>
                <div className="mt-16">
                    {faqData.map((item, index) => (
                        <FaqItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;