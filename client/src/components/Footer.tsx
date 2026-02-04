import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal dark:bg-background-dark py-16 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6 group">
              <span className="font-body font-light text-sm md:text-base tracking-[0.2em] md:tracking-[0.3em] uppercase text-cream group-hover:text-primary transition-colors">
                CREATE<span className="text-primary text-[17px] md:text-[19px] mx-0.5 sm:mx-1 group-hover:text-cream transition-colors">X</span>ARC<span className="text-primary text-[17px] md:text-[19px] group-hover:text-cream transition-colors">H</span>ITECTS
              </span>
            </Link>
            <p className="text-cream/60 max-w-md leading-relaxed mb-6">
              Crafting innovative spaces that inspire and endure. From concept to creation, we bring your architectural dreams to life.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.google.com/maps/search/No+14+1st+floor,+VGP+Amudha+Nagar,+Maduravoyal,+Chennai,+Tamil+Nadu+600095,+India" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Location"
              >
                <span className="material-icons text-lg">location_on</span>
              </a>
              <a 
                href="mailto:createxarchitects@gmail.com" 
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Email"
              >
                <span className="material-icons text-lg">mail</span>
              </a>
              <a 
                href="tel:+917358362016" 
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Phone"
              >
                <span className="material-icons text-lg">call</span>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-cream font-medium mb-6">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-cream/60 hover:text-primary transition-colors">Home</Link>
              <Link to="/about" className="text-cream/60 hover:text-primary transition-colors">About Us</Link>
              <Link to="/services" className="text-cream/60 hover:text-primary transition-colors">Services</Link>
              <Link to="/gallery" className="text-cream/60 hover:text-primary transition-colors">Gallery</Link>
              <Link to="/contact" className="text-cream/60 hover:text-primary transition-colors">Contact</Link>
            </nav>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-cream font-medium mb-6">Contact</h4>
            <div className="space-y-4">
              <div>
                <p className="text-cream/40 text-sm mb-1">Address</p>
                <p className="text-cream/80 text-sm">No 14, 1st floor, VGP Amudha Nagar,<br />Maduravoyal, Chennai - 600095</p>
              </div>
              <div>
                <p className="text-cream/40 text-sm mb-1">Email</p>
                <a href="mailto:createxarchitects@gmail.com" className="text-cream/80 text-sm hover:text-primary transition-colors">
                  createxarchitects@gmail.com
                </a>
              </div>
              <div>
                <p className="text-cream/40 text-sm mb-1">Phone</p>
                <a href="tel:+917358362016" className="text-cream/80 text-sm hover:text-primary transition-colors">
                  +91 7358 362 016
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream/40 text-sm">
            © {new Date().getFullYear()} CreateX Architects. All rights reserved.
          </p>
          <p className="text-cream/40 text-sm">
            Designed & Developed by <span className="text-primary">ReinCodeX</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
