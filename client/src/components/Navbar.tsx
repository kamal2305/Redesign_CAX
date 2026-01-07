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
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-500 ${
        scrolled 
          ? 'bg-surface-light/95 dark:bg-background-dark/95 backdrop-blur-md h-20 shadow-md' 
          : 'bg-transparent h-24'
      } border-b border-transparent dark:border-white/5`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center group cursor-pointer relative z-[110]">
            <span className={`font-body font-light text-[10px] xs:text-xs sm:text-sm md:text-base tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase transition-colors ${
              isOpen ? 'text-white' : 'text-background-dark dark:text-white'
            } group-hover:text-primary`}>
              CREATE<span className="text-primary text-[15px] sm:text-[17px] md:text-[19px] lg:text-[22px] mx-0.5 sm:mx-1 transition-colors group-hover:text-background-dark dark:group-hover:text-white">X</span>ARC<span className="text-primary text-[15px] sm:text-[17px] md:text-[19px] lg:text-[22px] transition-colors group-hover:text-background-dark dark:group-hover:text-white">H</span>ITECTS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs font-bold uppercase tracking-widest transition-colors relative group ${
                  location.pathname === link.path 
                    ? 'text-primary' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Link
              to="/contact"
              className="text-xs font-bold uppercase tracking-widest text-primary border border-primary px-6 py-2 hover:bg-primary hover:text-background-dark transition-all duration-300"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center relative z-[110]">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`hover:text-primary focus:outline-none transition-colors ${
                isOpen ? 'text-white' : 'text-gray-700 dark:text-white'
              }`}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <span className="material-icons text-4xl">{isOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay - Higher Z-Index to cover floating buttons */}
      <div className={`fixed inset-0 bg-background-dark z-[100] md:hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-x-full'
      }`}>
        <div className="flex flex-col items-center justify-center h-full space-y-10 px-6 relative z-10">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-3xl font-display font-medium text-white uppercase tracking-[0.2em] hover:text-primary transition-all duration-300 transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          <div className={`w-12 h-px bg-primary/50 transition-all duration-500 delay-400 ${isOpen ? 'scale-x-100' : 'scale-x-0'}`}></div>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={`text-3xl font-display font-bold text-primary uppercase tracking-[0.2em] transition-all duration-500 delay-500 transform ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Contact
            <div className="h-0.5 bg-primary w-full mt-2"></div>
          </Link>
        </div>
        
        {/* Mobile Footer Info */}
        <div className={`absolute bottom-12 left-0 w-full text-center transition-all duration-700 delay-700 ${isOpen ? 'opacity-40' : 'opacity-0'}`}>
          <p className="text-[10px] uppercase tracking-[0.4em] text-white">CreateX Architects Studio</p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
