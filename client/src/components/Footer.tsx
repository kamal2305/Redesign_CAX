import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../config';

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-charcoal px-4 py-16 transition-colors sm:px-6 lg:px-8 dark:bg-background-dark">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.16),transparent_22%),linear-gradient(145deg,#030718_0%,#091126_46%,#030718_100%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 grid gap-8 rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-bold text-charcoal">CX</div>
              <div>
                <span className="block font-display text-lg font-bold uppercase tracking-[0.28em] text-cream">
                  CREATE<span className="text-primary">X</span> ARCHITECTS
                </span>
                <span className="text-xs uppercase tracking-[0.24em] text-cream/45">{COMPANY_INFO.tagline}</span>
              </div>
            </Link>
            <p className="mt-6 max-w-xl text-sm leading-7 text-cream/65">
              Crafting innovative spaces that inspire and endure. From concept to creation, we bring your architectural dreams to life with architecture, interior design, and construction management.
            </p>
            <div className="mt-6 flex gap-4">
              <a 
                href="https://www.google.com/maps/search/No+14+1st+floor,+VGP+Amudha+Nagar,+Maduravoyal,+Chennai,+Tamil+Nadu+600095,+India" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream/60 transition-all duration-300 hover:bg-primary hover:text-white"
                aria-label="Location"
              >
                <span className="material-icons text-lg">location_on</span>
              </a>
              <a 
                href="mailto:createxarchitects@gmail.com" 
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream/60 transition-all duration-300 hover:bg-primary hover:text-white"
                aria-label="Email"
              >
                <span className="material-icons text-lg">mail</span>
              </a>
              <a 
                href="tel:+917358362016" 
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream/60 transition-all duration-300 hover:bg-primary hover:text-white"
                aria-label="Phone"
              >
                <span className="material-icons text-lg">call</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-cream/45">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-cream/70 transition-colors hover:text-primary">Home</Link>
              <Link to="/about" className="text-cream/70 transition-colors hover:text-primary">About Us</Link>
              <Link to="/services" className="text-cream/70 transition-colors hover:text-primary">Services</Link>
              <Link to="/gallery" className="text-cream/70 transition-colors hover:text-primary">Gallery</Link>
              <Link to="/contact" className="text-cream/70 transition-colors hover:text-primary">Contact</Link>
            </nav>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-cream/45">Contact</h4>
            <div className="space-y-4">
              <div>
                <p className="mb-1 text-sm text-cream/40">Address</p>
                <p className="text-sm text-cream/80">No 14, 1st floor, VGP Amudha Nagar,<br />Maduravoyal, Chennai - 600095</p>
              </div>
              <div>
                <p className="mb-1 text-sm text-cream/40">Email</p>
                <a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-sm text-cream/80 transition-colors hover:text-primary">
                  {COMPANY_INFO.contact.email}
                </a>
              </div>
              <div>
                <p className="mb-1 text-sm text-cream/40">Phone</p>
                <a href="tel:+917358362016" className="text-sm text-cream/80 transition-colors hover:text-primary">
                  +91 7358 362 016
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-cream/40">
            © {new Date().getFullYear()} CreateX Architects. All rights reserved.
          </p>
          <p className="text-sm text-cream/40">
            Designed & Developed by <span className="text-primary">ReinCodeX</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
