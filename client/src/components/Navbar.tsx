import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { COMPANY_INFO } from '../config';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <header 
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled 
          ? 'h-[74px] border-b border-charcoal/8 bg-white/88 shadow-[0_18px_40px_rgba(3,7,24,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#071225]/92' 
          : 'h-[92px] bg-transparent dark:bg-[#020814]/55 dark:backdrop-blur-xl'
      }`}
    >
      <div className="mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className="group relative z-[110] flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/35 bg-[linear-gradient(180deg,#fff8e8_0%,#f4dfaa_100%)] text-sm font-bold text-[#6f4d00] shadow-[0_12px_30px_rgba(184,138,16,0.18)] dark:border-primary/35 dark:bg-[linear-gradient(180deg,#1c263b_0%,#11192c_100%)] dark:text-[#f3d070]">
              <span className="relative block h-5 w-5">
                <span className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-current opacity-90" />
                <span className="absolute right-0 top-0 h-full w-[2px] rounded-full bg-current opacity-90" />
                <span className="absolute left-1/2 top-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-current opacity-75" />
              </span>
            </div>
            <div>
              <span className={`block font-display text-sm font-bold uppercase tracking-[0.28em] transition-colors ${
                isOpen ? 'text-white' : 'text-charcoal dark:text-white'
              }`}>
                CREATE<span className="text-primary">X</span> ARCHITECTS
              </span>
              <span className={`hidden text-[11px] uppercase tracking-[0.24em] sm:block ${
                isOpen ? 'text-white/74' : 'text-charcoal/55 dark:text-cream/70'
              }`}>
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-3 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  location.pathname === link.path 
                    ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal' 
                    : 'text-charcoal/78 hover:bg-white hover:text-charcoal dark:text-white/92 dark:hover:bg-white/12 dark:hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(184,138,16,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Contact
              <span className="material-icons text-base">north_east</span>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center relative z-[110]">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`rounded-full border p-2.5 transition-all ${
                isOpen 
                  ? 'border-white/20 bg-white/10 text-white' 
                  : 'border-charcoal/10 bg-white/88 text-charcoal shadow-sm dark:border-white/10 dark:bg-surface-dark dark:text-white'
              }`}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <span className="material-icons text-2xl">{isOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`fixed inset-0 z-[100] md:hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      } bg-charcoal`}>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#061228_0%,#030718_38%,#d4af37_180%)]" />
        <div className="absolute left-8 top-24 h-40 w-40 rounded-full border border-white/10" />
        <div className="absolute bottom-20 right-8 h-56 w-56 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute right-10 top-40 h-24 w-24 rounded-[28px] border border-primary/30 bg-primary/10 rotate-12" />
        
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6 relative z-10">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-3xl font-display font-bold text-white transition-all duration-300 transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          <div className={`w-16 h-px bg-white/30 transition-all duration-500 delay-400 ${isOpen ? 'scale-x-100' : 'scale-x-0'}`}></div>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={`rounded-full bg-primary px-8 py-3 font-semibold text-white transition-all duration-500 delay-500 transform ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Contact Us
          </Link>
        </div>
        
        {/* Mobile Footer Info */}
        <div className={`absolute bottom-8 left-0 w-full text-center transition-all duration-700 delay-700 ${isOpen ? 'opacity-60' : 'opacity-0'}`}>
          <p className="text-sm text-white/80">CreateX Architects Studio</p>
          <p className="mt-1 text-xs text-white/50">{COMPANY_INFO.location.city}, {COMPANY_INFO.location.country}</p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
