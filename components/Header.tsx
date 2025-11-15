import React, { useState, useEffect, useRef } from 'react';
import { CodcallLogo } from '../constants';

// FIX: Add explicit type to navLinks to allow for optional href and links properties,
// making the data structure match the generic usage in the component.
const navLinks: {
  title: string;
  href?: string;
  links?: {
    title: string;
    href: string;
    external?: boolean;
  }[];
}[] = [
  {
    title: 'Features',
    links: [
      { title: 'Why Choose Codcall?', href: '#features' },
      { title: 'What Makes Us Different', href: '#differentiators' },
      { title: 'Use Cases', href: '#use-cases' },
      { title: 'Real-Time Insights', href: '#insights' },
    ]
  },
  {
    title: 'Demo',
    links: [
      { title: 'See it in Action', href: '#demo' },
      { title: 'Book a Live Demo', href: 'https://calendly.com/mustafashoukat-ai/demo-call', external: true },
    ]
  },
  {
    title: 'Contact',
    links: [
      { title: 'Email Us', href: 'mailto:info@codcall.software', external: true },
      { title: 'Call Us', href: 'tel:+923126938208', external: true },
      { title: 'View Address', href: 'https://www.google.com/maps/search/?api=1&query=1606+Spruce+Street,+Suite+1R+Philadelphia,+PA+19103', external: true },
      { title: 'More Info', href: '#contact' },
    ]
  }
];

const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggle = (title: string) => {
    setOpenMenu(openMenu === title ? null : title);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="#" aria-label="Home">
                <CodcallLogo className="h-8 w-auto text-brand-cyan-600" />
            </a>
            <span className="ml-3 text-2xl font-bold text-slate-800">Codcall</span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <nav ref={navRef} className="flex items-center space-x-1">
              {navLinks.map((navItem) => (
                <div
                  key={navItem.title}
                  className="relative"
                >
                  <a
                    href={navItem.href || '#'}
                    onClick={(e) => {
                      if (navItem.links) {
                        e.preventDefault();
                        handleToggle(navItem.title);
                      }
                    }}
                    className="px-4 py-2 flex items-center text-slate-600 hover:text-brand-cyan-600 transition-colors rounded-md"
                  >
                    {navItem.title}
                    {navItem.links && <ChevronDownIcon className={`ml-1 h-5 w-5 transition-transform duration-200 ${openMenu === navItem.title ? 'rotate-180' : ''}`} />}
                  </a>
                  {navItem.links && openMenu === navItem.title && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                      <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        {navItem.links.map(subLink => (
                          <a
                            key={subLink.title}
                            href={subLink.href}
                            target={subLink.external ? '_blank' : '_self'}
                            rel={subLink.external ? 'noopener noreferrer' : ''}
                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-brand-cyan-600"
                            role="menuitem"
                            onClick={() => setOpenMenu(null)}
                          >
                            {subLink.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <a
              href="https://calendly.com/mustafashoukat-ai/demo-call"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-brand-cyan-500 text-white font-semibold rounded-lg shadow-md hover:bg-brand-cyan-600 transition-all transform hover:scale-105"
            >
              Get Started
            </a>
          </div>

          <div className="md:hidden">
            <button className="text-slate-600 hover:text-brand-cyan-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
