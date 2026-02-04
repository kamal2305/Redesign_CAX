import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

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
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-500 ${
        scrolled 
          ? 'bg-cream/95 dark:bg-background-dark/95 backdrop-blur-md h-16 shadow-sm' 
          : 'bg-transparent h-20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center group cursor-pointer relative z-[110]">
            <span className={`font-body font-light text-[10px] xs:text-xs sm:text-sm md:text-base tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase transition-colors ${
              isOpen ? 'text-white' : 'text-charcoal dark:text-cream'
            } group-hover:text-primary`}>
              CREATE<span className="text-primary text-[15px] sm:text-[17px] md:text-[19px] lg:text-[22px] mx-0.5 sm:mx-1 transition-colors group-hover:text-charcoal dark:group-hover:text-cream">X</span>ARC<span className="text-primary text-[15px] sm:text-[17px] md:text-[19px] lg:text-[22px] transition-colors group-hover:text-charcoal dark:group-hover:text-cream">H</span>ITECTS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-all relative group ${
                  location.pathname === link.path 
                    ? 'text-primary' 
                    : 'text-charcoal/70 dark:text-cream/70 hover:text-primary'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center relative z-[110]">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-full transition-all ${
                isOpen 
                  ? 'text-white bg-white/10' 
                  : 'text-charcoal dark:text-cream hover:bg-primary/10'
              }`}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <span className="material-icons text-2xl">{isOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`fixed inset-0 bg-primary z-[100] md:hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-32 h-32 border border-white/10 rounded-full" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6 relative z-10">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-3xl font-display font-medium text-white hover:text-accent transition-all duration-300 transform ${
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
            className={`px-8 py-3 bg-white text-primary font-medium rounded-full transition-all duration-500 delay-500 transform hover:bg-accent hover:text-white ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Contact Us
          </Link>
        </div>
        
        {/* Mobile Footer Info */}
        <div className={`absolute bottom-8 left-0 w-full text-center transition-all duration-700 delay-700 ${isOpen ? 'opacity-60' : 'opacity-0'}`}>
          <p className="text-sm text-white/80">CreateX Architects Studio</p>
          <p className="text-xs text-white/50 mt-1">Chennai, India</p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
