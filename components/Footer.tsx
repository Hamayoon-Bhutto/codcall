import React from 'react';
import { CodcallLogo, YoutubeIcon, InstagramIcon, FacebookIcon, TwitterIcon, ThreadsIcon, LinkedInIcon } from '../constants';

const socials = [
    { href: 'https://www.youtube.com/channel/UC0eBhPJxGQnmtt5utqBQvbA', label: 'YouTube', icon: YoutubeIcon },
    { href: 'https://www.instagram.com/codagentic.software/?hl=en', label: 'Instagram', icon: InstagramIcon },
    { href: 'https://www.facebook.com/Codagentic/', label: 'Facebook', icon: FacebookIcon },
    { href: 'https://x.com/CodAgentic', label: 'X (formerly Twitter)', icon: TwitterIcon },
    { href: 'https://www.threads.net/@codagentic.software', label: 'Threads', icon: ThreadsIcon },
    { href: 'https://www.linkedin.com/company/codagentic-ai/', label: 'LinkedIn', icon: LinkedInIcon },
];

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center text-center">
            <div className="flex items-center">
                <CodcallLogo className="h-8 w-auto text-brand-cyan-400" />
                <span className="ml-3 text-2xl font-bold text-white">Codcall</span>
            </div>
            <p className="mt-4 text-slate-400 max-w-md">
                Codcall is an enterprise-grade AI voice platform engineered to bridge the gap between artificial intelligence and human interaction, delivering crystal-clear, secure, and intelligent communication at scale.
            </p>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-700 flex flex-col items-center text-slate-400 text-sm">
            <div className="flex items-center space-x-4">
                <span className="font-medium">Follow us on</span>
                <div className="flex items-center space-x-5">
                    {socials.map((social) => (
                        <a 
                            key={social.label}
                            href={social.href} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="text-slate-400 hover:text-brand-cyan-400 transition-colors"
                        >
                            <social.icon className="h-6 w-6" />
                        </a>
                    ))}
                </div>
            </div>
            <p className="mt-6">&copy; {new Date().getFullYear()} Codcall. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
