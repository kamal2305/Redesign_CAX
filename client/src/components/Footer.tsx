import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-[#0B101E] py-16 px-6 lg:px-8 border-t border-gray-200 dark:border-white/5 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col items-center md:items-start">
          <Link to="/" className="font-body font-light text-sm md:text-base tracking-[0.2em] md:tracking-[0.3em] uppercase text-background-dark dark:text-white mb-4 group hover:text-primary transition-colors">
            CREATE<span className="text-primary text-[17px] md:text-[19px] mx-0.5 sm:mx-1 group-hover:text-background-dark dark:group-hover:text-white transition-colors">X</span>ARC<span className="text-primary text-[17px] md:text-[19px] group-hover:text-background-dark dark:group-hover:text-white transition-colors">H</span>ITECTS
          </Link>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest">© 2025 CreateX Architects</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">Designed & Developed by ReinCodeX</p>
        </div>

        <nav className="flex gap-8">
          <Link to="/" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-primary transition-colors">Home</Link>
          <Link to="/about" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-primary transition-colors">About</Link>
          <Link to="/services" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-primary transition-colors">Services</Link>
          <Link to="/gallery" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-primary transition-colors">Gallery</Link>
        </nav>

        <div className="flex gap-8">
          <a href="https://www.google.com/maps/search/No+14+1st+floor,+VGP+Amudha+Nagar,+Maduravoyal,+Chennai,+Tamil+Nadu+600095,+India" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="Location">
            <span className="material-icons">public</span>
          </a>
          <a href="mailto:createxarchitects@gmail.com" className="text-gray-400 hover:text-primary transition-colors" aria-label="Mail">
            <span className="material-icons">mail</span>
          </a>
          <a href="tel:+917358362016" className="text-gray-400 hover:text-primary transition-colors" aria-label="Call">
            <span className="material-icons">call</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
