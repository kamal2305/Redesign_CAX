import React, { useState, useEffect, useRef } from 'react';
import { TeamMember } from '../types';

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

// Keywords to highlight in team bios
const HIGHLIGHT_KEYWORDS = [
  'Principal Architect',
  'Landscape Architecture',
  'Landscape',
  'CADD',
  'interior architecture',
  'interior environments',
  'landscape design',
  'sustainability',
  'holistic',
  'human-centered',
  '3D Modeling',
  'Landscape Planning',
  'Createx Architects',
  'functionality',
  'aesthetic excellence',
];

// Function to highlight keywords in text
const highlightKeywords = (text: string): React.ReactNode => {
  if (!text) return text;

  const parts: { text: string; highlighted: boolean }[] = [];
  let lastIndex = 0;

  // Create a regex that matches any of the keywords (case-insensitive)
  const regex = new RegExp(`(${HIGHLIGHT_KEYWORDS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');

  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, match.index), highlighted: false });
    }
    parts.push({ text: match[0], highlighted: true });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), highlighted: false });
  }

  if (parts.length === 0) return text;

  return parts.map((part, idx) =>
    part.highlighted ? (
      <span key={idx} className="text-primary font-medium">{part.text}</span>
    ) : (
      <span key={idx}>{part.text}</span>
    )
  );
};

// Resolve local asset paths with Vite base URL
const resolveAssetUrl = (url: string): string => {
  if (!url || url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
  const base = import.meta.env.BASE_URL || '/';
  // Avoid double slashes: base ends with '/' and url starts with '/'
  if (url.startsWith('/') && base.endsWith('/')) {
    return `${base}${url.slice(1)}`;
  }
  return `${base}${url}`;
};

const About: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const heroAnimation = useScrollAnimation();
  const legacyAnimation = useScrollAnimation();
  const teamAnimation = useScrollAnimation();
  const valuesAnimation = useScrollAnimation();

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await fetch('/api/team');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTeam(data);
      } catch (error) {
        console.error('Error fetching team members:', error);
        setTeam([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);


  return (
    <div className="pt-20 min-h-screen bg-cream dark:bg-background-dark">
      {/* Hero Header */}
      <section className="relative py-24 sm:py-32 md:py-40 flex items-center justify-center overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full animate-float" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-accent/20 rounded-full animate-float-delayed" />
        <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-primary/30 rounded-full animate-bounce-gentle" />
        
        <div 
          ref={heroAnimation.ref}
          className={`relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto transition-all duration-1000 ${heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-6 animate-fade-in-down">
            Our Story
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-charcoal dark:text-cream mb-6 leading-[1.1]">
            Designing the
            <br />
            <span className="text-primary">Extraordinary</span>
          </h1>
          <p className="font-serif text-lg sm:text-xl text-charcoal/70 dark:text-cream/70 max-w-2xl mx-auto leading-relaxed">
            We don't just build structures; we craft environments that inspire, endure, and elevate the human experience.
          </p>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div 
          ref={legacyAnimation.ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${legacyAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div>
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-6">
              Our Legacy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-cream mb-8 leading-[1.2]">
              A Legacy of
              <br />
              <span className="text-primary">Innovation</span>
            </h2>
            <div className="space-y-6 text-charcoal/70 dark:text-cream/70 leading-relaxed">
              <p>Founded in 2024, CreateX Architects began with a simple yet ambitious vision: to bridge the gap between functional engineering and artistic expression.</p>
              <p>In our journey, we have evolved into a multidisciplinary firm known for our commitment to sustainable design and aesthetic precision.</p>
              <p>Our portfolio spans residential masterpieces, commercial landmarks, and cultural hubs. We believe that every line drawn on paper should translate into a meaningful interaction in the real world.</p>
            </div>
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-charcoal/10 dark:border-cream/10">
              <div className="text-center">
                <span className="block text-3xl sm:text-4xl font-display font-bold text-primary">15+</span>
                <span className="text-sm text-charcoal/60 dark:text-cream/60 mt-1">Projects</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl sm:text-4xl font-display font-bold text-accent">1+</span>
                <span className="text-sm text-charcoal/60 dark:text-cream/60 mt-1">Years</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl sm:text-4xl font-display font-bold text-primary">2+</span>
                <span className="text-sm text-charcoal/60 dark:text-cream/60 mt-1">Awards</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-square bg-sand dark:bg-surface-dark rounded-3xl overflow-hidden">
              {/* Decorative blobs */}
              <div className="absolute inset-0 bg-primary/5 blob transform -rotate-12" />
              <div className="absolute inset-8 bg-white/50 dark:bg-surface-dark/50 rounded-2xl flex items-center justify-center p-12">
                <div className="text-center">
                  <span className="material-icons text-7xl text-primary mb-6">architecture</span>
                  <p className="font-serif italic text-charcoal dark:text-cream text-xl sm:text-2xl leading-relaxed">
                    "Architecture is a visual art, and the buildings speak for themselves."
                  </p>
                </div>
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-surface-dark p-5 rounded-2xl shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="material-icons text-primary">verified</span>
                </div>
                <div>
                  <p className="font-medium text-charcoal dark:text-cream">Award Winning</p>
                  <p className="text-xs text-charcoal/60 dark:text-cream/60">Design Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-surface-dark">
        <div 
          ref={teamAnimation.ref}
          className={`max-w-7xl mx-auto transition-all duration-1000 ${teamAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-4">
                The Minds
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-cream">
                Meet the <span className="text-primary">Team</span>
              </h2>
            </div>
            <p className="text-charcoal/60 dark:text-cream/60 max-w-md md:text-right">
              Our diverse team of experts brings together decades of combined experience in architecture, design, and engineering.
            </p>
          </div>
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {team.map((member, idx) => (
                <div
                  key={member.id}
                  className={`group cursor-pointer ${teamAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                  onClick={() => setSelectedMember(member)}
                >
                  <div className="relative aspect-[3/4] bg-sand dark:bg-background-dark mb-4 sm:mb-6 overflow-hidden rounded-xl sm:rounded-2xl group-hover:shadow-xl transition-all duration-500">
                    <img
                      src={resolveAssetUrl(member.imageUrl)}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 sm:p-6">
                      <span className="text-primary text-xs font-medium uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="material-icons text-sm">person</span>
                        View Profile
                      </span>
                      {member.specializations && member.specializations.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {member.specializations.slice(0, 2).map((spec, specIdx) => (
                            <span key={specIdx} className="text-[10px] bg-white/20 text-white px-2 py-1 rounded-full">
                              {spec}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="font-display text-base sm:text-lg lg:text-xl text-charcoal dark:text-cream group-hover:text-primary transition-colors leading-tight">{member.name}</h3>
                  <p className="text-xs sm:text-sm text-primary mt-1">{member.role}</p>
                  {member.experience && (
                    <p className="text-[10px] sm:text-xs text-charcoal/50 dark:text-cream/50 mt-1 sm:mt-2">{member.experience} experience</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-background-dark">
        <div 
          ref={valuesAnimation.ref}
          className={`max-w-7xl mx-auto transition-all duration-1000 ${valuesAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-4">
              Our Approach
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-cream">
              Core <span className="text-primary">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'eco', title: 'Sustainability', desc: 'Every project we undertake prioritizes environmental responsibility and long-term ecological impact.' },
              { icon: 'auto_awesome', title: 'Innovation', desc: 'We embrace cutting-edge technology and creative thinking to push the boundaries of what\'s possible.' },
              { icon: 'handshake', title: 'Collaboration', desc: 'Our client partnerships are built on transparency, communication, and shared vision for success.' },
            ].map((value, idx) => (
              <div 
                key={idx} 
                className={`group text-center p-8 bg-white dark:bg-surface-dark rounded-2xl hover:shadow-xl transition-all duration-500 ${valuesAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span className="material-icons text-3xl text-primary group-hover:text-white transition-colors">{value.icon}</span>
                </div>
                <h3 className="font-display text-xl text-charcoal dark:text-cream mb-4 group-hover:text-primary transition-colors">{value.title}</h3>
                <p className="text-charcoal/60 dark:text-cream/60 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Member Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
          onClick={() => setSelectedMember(null)}
        >
          {/* Close button - fixed position for mobile visibility */}
          <button
            onClick={() => setSelectedMember(null)}
            className="fixed top-4 right-4 z-[110] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-charcoal shadow-lg flex items-center justify-center text-charcoal dark:text-cream hover:bg-primary hover:text-white transition-all"
          >
            <span className="material-icons text-xl sm:text-2xl">close</span>
          </button>
          
          <div
            className="bg-cream dark:bg-surface-dark max-w-4xl w-full max-h-[90vh] sm:max-h-[85vh] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-scale-in my-auto overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="md:w-1/2 aspect-[4/3] sm:aspect-square md:aspect-auto relative flex-shrink-0">
              <img
                src={resolveAssetUrl(selectedMember.imageUrl)}
                alt={selectedMember.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent md:hidden" />
            </div>
            <div className="md:w-1/2 p-6 sm:p-8 md:p-12 relative flex-shrink-0 md:overflow-y-auto">

              <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-xs font-medium text-primary mb-3 sm:mb-4">{selectedMember.role}</span>
              <h2 className="font-display text-2xl sm:text-3xl text-charcoal dark:text-cream mb-3 sm:mb-4">{selectedMember.name}</h2>

              {selectedMember.bio && (
                <p className="text-sm sm:text-base text-charcoal/70 dark:text-cream/70 mb-4 sm:mb-6 leading-relaxed">{highlightKeywords(selectedMember.bio)}</p>
              )}

              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {selectedMember.experience && (
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="material-icons text-primary text-xs sm:text-sm">work</span>
                    </div>
                    <span className="text-sm sm:text-base text-charcoal/70 dark:text-cream/70">{selectedMember.experience} experience</span>
                  </div>
                )}
                {selectedMember.education && (
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="material-icons text-primary text-xs sm:text-sm">school</span>
                    </div>
                    <span className="text-sm sm:text-base text-charcoal/70 dark:text-cream/70">{selectedMember.education}</span>
                  </div>
                )}
              </div>

              {selectedMember.specializations && selectedMember.specializations.length > 0 && (
                <div className="mb-4 sm:mb-6">
                  <h4 className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-charcoal/50 dark:text-cream/50 mb-2 sm:mb-3">Specializations</h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {selectedMember.specializations.map((spec, idx) => (
                      <span key={idx} className="text-[10px] sm:text-xs bg-primary/10 text-primary px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2 sm:gap-3 pt-4 sm:pt-6 border-t border-charcoal/10 dark:border-cream/10">
                {selectedMember.email && (
                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-charcoal/10 dark:bg-cream/10 flex items-center justify-center text-charcoal/60 dark:text-cream/60 hover:bg-primary hover:text-white transition-all"
                  >
                    <span className="material-icons text-base sm:text-lg">email</span>
                  </a>
                )}
                {selectedMember.linkedin && (
                  <a
                    href={selectedMember.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-charcoal/10 dark:bg-cream/10 flex items-center justify-center text-charcoal/60 dark:text-cream/60 hover:bg-primary hover:text-white transition-all"
                  >
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
                {selectedMember.twitter && (
                  <a
                    href={selectedMember.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-charcoal/10 dark:bg-cream/10 flex items-center justify-center text-charcoal/60 dark:text-cream/60 hover:bg-primary hover:text-white transition-all"
                  >
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
