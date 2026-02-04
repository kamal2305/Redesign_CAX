import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

// Animated architectural illustration SVG
const ArchitecturalIllustration: React.FC = () => (
  <svg viewBox="0 0 800 600" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Building Main Structure */}
    <g className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <rect x="200" y="200" width="400" height="300" stroke="#D4AF37" strokeWidth="2" fill="none" className="draw-line is-visible" />
      <rect x="220" y="220" width="80" height="100" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <rect x="320" y="220" width="80" height="100" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <rect x="420" y="220" width="80" height="100" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <rect x="520" y="220" width="60" height="280" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
    </g>
    
    {/* Trees and Nature Elements */}
    <g className="animate-float" style={{ animationDelay: '0.5s' }}>
      <ellipse cx="100" cy="420" rx="60" ry="80" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.6" />
      <line x1="100" y1="500" x2="100" y2="550" stroke="#D4AF37" strokeWidth="2" opacity="0.6" />
    </g>
    <g className="animate-float-delayed" style={{ animationDelay: '0.7s' }}>
      <ellipse cx="700" cy="380" rx="70" ry="90" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.6" />
      <line x1="700" y1="470" x2="700" y2="530" stroke="#D4AF37" strokeWidth="2" opacity="0.6" />
    </g>
    
    {/* Decorative Plants */}
    <g className="animate-fade-in" style={{ animationDelay: '0.9s' }}>
      <path d="M150 500 Q160 450 140 420 Q130 450 150 500" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M160 500 Q180 440 155 400 Q145 440 160 500" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M650 500 Q670 460 650 430 Q640 460 650 500" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
    </g>
    
    {/* Ground Line */}
    <line x1="50" y1="500" x2="750" y2="500" stroke="#D4AF37" strokeWidth="2" opacity="0.4" className="animate-fade-in" style={{ animationDelay: '0.2s' }} />
    
    {/* Accent Circles */}
    <circle cx="400" cy="150" r="30" stroke="#D4AF37" strokeWidth="1.5" fill="none" className="animate-scale-in" style={{ animationDelay: '1s' }} />
    <circle cx="400" cy="150" r="20" stroke="#D4AF37" strokeWidth="1" fill="none" opacity="0.5" className="animate-scale-in" style={{ animationDelay: '1.1s' }} />
  </svg>
);

// Floating decorative elements
const FloatingElements: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rounded-full animate-float" />
    <div className="absolute top-40 right-20 w-32 h-32 border border-primary/20 rounded-full animate-float-delayed" />
    <div className="absolute bottom-40 left-20 w-16 h-16 bg-primary/5 blob animate-float" style={{ animationDelay: '1s' }} />
    <div className="absolute top-60 left-1/4 w-3 h-3 bg-primary/40 rounded-full animate-bounce-gentle" />
    <div className="absolute top-32 right-1/3 w-2 h-2 bg-primary/40 rounded-full animate-bounce-gentle" style={{ animationDelay: '0.5s' }} />
    <div className="absolute bottom-60 right-1/4 w-4 h-4 bg-primary/30 rounded-full animate-bounce-gentle" style={{ animationDelay: '1s' }} />
  </div>
);

const Home: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const featuresAnimation = useScrollAnimation();
  const statsAnimation = useScrollAnimation();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-cream dark:bg-background-dark overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 lg:pt-0">
        <FloatingElements />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30 dark:opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #7C9A82 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
            {/* Left Content */}
            <div className={`space-y-8 ${mounted ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}>
              {/* Badge */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full ${mounted ? 'animate-fade-in-down' : ''}`}>
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-xs font-medium text-primary uppercase tracking-wider">Architecture Studio</span>
              </div>
              
              {/* Main Heading */}
              <div className="space-y-2">
                <h1 className={`font-body font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-charcoal dark:text-cream tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] leading-tight uppercase ${mounted ? 'animate-fade-in-up' : ''}`}>
                  CREATE<span className="text-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl mx-1 sm:mx-2">X</span>ARC<span className="text-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl">H</span>ITECTS
                </h1>
              </div>
              
              {/* Description */}
              <p className={`font-serif italic text-lg sm:text-xl text-charcoal/70 dark:text-cream/70 max-w-md leading-relaxed ${mounted ? 'animate-fade-in-up delay-300' : ''}`}>
                — You dream, We create. —
              </p>
              
              {/* CTA Buttons */}
              <div className={`flex flex-wrap gap-4 ${mounted ? 'animate-fade-in-up delay-400' : ''}`}>
                <Link 
                  to="/gallery" 
                  className="group relative px-8 py-4 bg-primary text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore
                    <span className="material-icons text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                  <div className="absolute inset-0 bg-primary-dark transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </Link>
                <Link 
                  to="/contact" 
                  className="px-8 py-4 border-2 border-charcoal/20 dark:border-cream/20 text-charcoal dark:text-cream font-medium rounded-full hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Get Started
                </Link>
              </div>
              
              {/* Quick Stats */}
              <div className={`flex gap-8 pt-8 border-t border-charcoal/10 dark:border-cream/10 ${mounted ? 'animate-fade-in-up delay-500' : ''}`}>
                <div>
                  <span className="block text-3xl font-display font-bold text-primary">15+</span>
                  <span className="text-sm text-charcoal/60 dark:text-cream/60">Projects</span>
                </div>
                <div>
                  <span className="block text-3xl font-display font-bold text-primary">100%</span>
                  <span className="text-sm text-charcoal/60 dark:text-cream/60">Satisfaction</span>
                </div>
                <div>
                  <span className="block text-3xl font-display font-bold text-primary">2+</span>
                  <span className="text-sm text-charcoal/60 dark:text-cream/60">Awards</span>
                </div>
              </div>
            </div>
            
            {/* Right Illustration */}
            <div className={`relative ${mounted ? 'animate-fade-in-left delay-300' : 'opacity-0'}`}>
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Decorative background blob */}
                <div className="absolute inset-0 bg-primary/5 blob transform -rotate-12" />
                <div className="absolute inset-4 bg-sand/50 dark:bg-surface-dark/50 blob transform rotate-6" />
                
                {/* Illustration */}
                <div className="relative z-10 p-8">
                  <ArchitecturalIllustration />
                </div>
                
                {/* Floating accent card */}
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="material-icons text-primary">architecture</span>
                    </div>
                    <div>
                      <p className="text-xs text-charcoal/60 dark:text-cream/60">Premium</p>
                      <p className="font-medium text-charcoal dark:text-cream">Design</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating accent card 2 */}
                <div className="absolute -top-4 -right-4 bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-xl animate-float-delayed">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="material-icons text-primary">star</span>
                    </div>
                    <div>
                      <p className="text-xs text-charcoal/60 dark:text-cream/60">Award</p>
                      <p className="font-medium text-charcoal dark:text-cream">Winning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-gentle">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-charcoal/40 dark:text-cream/40 uppercase tracking-widest">Scroll</span>
            <span className="material-icons text-primary animate-bounce">expand_more</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-surface-dark">
        <div 
          ref={featuresAnimation.ref}
          className={`max-w-7xl mx-auto transition-all duration-1000 ${featuresAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-4">
              Our Expertise
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-cream mb-4">
              What We <span className="text-primary">Offer</span>
            </h2>
            <p className="text-charcoal/60 dark:text-cream/60 max-w-2xl mx-auto">
              From initial concept to final construction, we provide comprehensive architectural solutions.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'home_work', title: 'Residential Design', desc: 'Custom homes that reflect your lifestyle and aspirations.' },
              { icon: 'apartment', title: 'Commercial Projects', desc: 'Innovative spaces that drive business success.' },
              { icon: 'nature', title: 'Landscape Planning', desc: 'Harmonious outdoor environments that complement architecture.' },
              { icon: 'view_in_ar', title: '3D Visualization', desc: 'Experience your project before construction begins.' },
              { icon: 'engineering', title: 'Construction Management', desc: 'Expert oversight from groundbreaking to completion.' },
              { icon: 'chair', title: 'Interior Design', desc: 'Thoughtfully curated spaces that inspire daily living.' },
            ].map((feature, idx) => (
              <div 
                key={idx}
                className={`group p-8 bg-cream dark:bg-background-dark rounded-2xl border border-transparent hover:border-primary/20 transition-all duration-500 hover:shadow-xl ${featuresAnimation.isVisible ? 'animate-fade-in-up' : ''}`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span className="material-icons text-2xl text-primary group-hover:text-white transition-colors">{feature.icon}</span>
                </div>
                <h3 className="font-display text-xl text-charcoal dark:text-cream mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-charcoal/60 dark:text-cream/60 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={statsAnimation.ref}
        className="py-24 px-4 sm:px-6 lg:px-8 bg-primary relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
        
        <div className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ${statsAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-6">
            Ready to Build Your Dream?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Let's create something extraordinary together. Our team is ready to bring your vision to life.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-primary font-medium rounded-full hover:bg-cream transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Start Your Project
            <span className="material-icons">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* Footer Quote */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-background-dark">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="font-serif italic text-2xl sm:text-3xl text-charcoal/80 dark:text-cream/80 leading-relaxed">
            "You dream, <span className="text-primary font-medium not-italic">We create.</span>"
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-primary/30" />
            <span className="text-sm text-charcoal/50 dark:text-cream/50 uppercase tracking-widest">CreateX Architects</span>
            <div className="w-12 h-px bg-primary/30" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
