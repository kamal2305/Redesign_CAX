import React, { useState, useEffect } from 'react';
import { TeamMember } from '../types';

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

const About: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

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
    <div className="pt-24 min-h-screen">
      {/* Hero Header */}
      <section className="relative h-[50vh] sm:h-[55vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Office"
            className="w-full h-full object-cover"
            src="https://picsum.photos/seed/office/1920/1080"
          />
          <div className="absolute inset-0 bg-background-dark/80 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <span className="block text-primary text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4">Our Story</span>
          <h1 className="font-body font-light text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-white tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase mb-4 sm:mb-6">
            DESIGNING THE <span className="text-primary">EXTRAORDINARY</span>
          </h1>
          <p className="font-serif text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-2">
            We don't just build structures; we craft environments that inspire, endure, and elevate the human experience.
          </p>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="font-body font-light text-2xl sm:text-3xl md:text-4xl text-gray-900 dark:text-white tracking-[0.1em] sm:tracking-[0.15em] uppercase mb-6 sm:mb-8">A LEGACY OF <br /><span className="text-primary">INNOVATION</span></h2>
            <div className="space-y-4 sm:space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed font-light text-base sm:text-lg">
              <p>Founded in 2024, CreateX Architects began with a simple yet ambitious vision: to bridge the gap between functional engineering and artistic expression.</p>
              <p>In our journey, we have evolved into a multidisciplinary firm known for our commitment to sustainable design and aesthetic precision.</p>
              <p>Our portfolio spans residential masterpieces, commercial landmarks, and cultural hubs. We believe that every line drawn on paper should translate into a meaningful interaction in the real world.</p>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-8 sm:mt-12 pt-8 sm:pt-12 border-t border-gray-200 dark:border-white/10">
              <div>
                <span className="block text-2xl sm:text-3xl md:text-4xl font-display text-primary font-bold">15+</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-500 mt-1">Projects</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl md:text-4xl font-display text-primary font-bold">1</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-500 mt-1">Year</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl md:text-4xl font-display text-primary font-bold">2+</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-500 mt-1">Awards</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-square bg-surface-dark rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-surface-dark via-background-dark to-surface-dark opacity-100"></div>
            <div className="relative z-10 text-center p-10 border border-primary/20 bg-background-dark/50 backdrop-blur-md">
              <span className="material-icons text-7xl text-primary mb-6">architecture</span>
              <p className="font-serif italic text-white text-2xl leading-relaxed">
                "Architecture is a visual art, and the buildings speak for themselves."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-primary text-xs font-bold uppercase tracking-widest">The Minds</span>
            <h2 className="text-4xl font-display text-gray-900 dark:text-white mt-2">Meet the Team</h2>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-4 md:mt-0 max-w-md text-right">
            Our diverse team of experts brings together decades of combined experience in architecture, design, and engineering.
          </p>
        </div>
        {loading ? (
          <div className="flex justify-center">
            <span className="material-icons animate-spin text-primary text-4xl">architecture</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member) => (
              <div
                key={member.id}
                className="group cursor-pointer"
                onClick={() => setSelectedMember(member)}
              >
                <div className="relative aspect-[3/4] bg-gray-100 dark:bg-white/5 mb-6 overflow-hidden rounded-sm border border-transparent dark:border-white/5 group-hover:border-primary/30 transition-all">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">View Profile</span>
                    {member.specializations && member.specializations.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {member.specializations.slice(0, 2).map((spec, idx) => (
                          <span key={idx} className="text-[10px] bg-white/10 text-white px-2 py-1 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-display font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">{member.name}</h3>
                <p className="text-sm text-primary uppercase tracking-widest mt-1">{member.role}</p>
                {member.experience && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{member.experience} experience</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 lg:px-8 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Our Approach</span>
            <h2 className="text-4xl font-display text-gray-900 dark:text-white mt-2">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8">
              <span className="material-icons text-5xl text-primary mb-6">eco</span>
              <h3 className="font-display text-2xl text-gray-900 dark:text-white mb-4">Sustainability</h3>
              <p className="text-gray-600 dark:text-gray-400">Every project we undertake prioritizes environmental responsibility and long-term ecological impact.</p>
            </div>
            <div className="text-center p-8">
              <span className="material-icons text-5xl text-primary mb-6">auto_awesome</span>
              <h3 className="font-display text-2xl text-gray-900 dark:text-white mb-4">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-400">We embrace cutting-edge technology and creative thinking to push the boundaries of what's possible.</p>
            </div>
            <div className="text-center p-8">
              <span className="material-icons text-5xl text-primary mb-6">handshake</span>
              <h3 className="font-display text-2xl text-gray-900 dark:text-white mb-4">Collaboration</h3>
              <p className="text-gray-600 dark:text-gray-400">Our client partnerships are built on transparency, communication, and shared vision for success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Member Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white dark:bg-surface-dark max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            onClick={e => e.stopPropagation()}
          >
            <div className="md:w-1/2 aspect-square md:aspect-auto">
              <img
                src={selectedMember.imageUrl}
                alt={selectedMember.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 relative">
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
              >
                <span className="material-icons">close</span>
              </button>

              <span className="text-primary text-xs font-bold uppercase tracking-widest">{selectedMember.role}</span>
              <h2 className="font-display text-3xl text-gray-900 dark:text-white mt-2 mb-4">{selectedMember.name}</h2>

              {selectedMember.bio && (
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{highlightKeywords(selectedMember.bio)}</p>
              )}

              <div className="space-y-4 mb-6">
                {selectedMember.experience && (
                  <div className="flex items-center gap-3">
                    <span className="material-icons text-primary text-lg">work</span>
                    <span className="text-gray-600 dark:text-gray-300">{selectedMember.experience} experience</span>
                  </div>
                )}
                {selectedMember.education && (
                  <div className="flex items-center gap-3">
                    <span className="material-icons text-primary text-lg">school</span>
                    <span className="text-gray-600 dark:text-gray-300">{selectedMember.education}</span>
                  </div>
                )}
              </div>

              {selectedMember.specializations && selectedMember.specializations.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">Specializations</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.specializations.map((spec, idx) => (
                      <span key={idx} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-white/10">
                {selectedMember.email && (
                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors"
                  >
                    <span className="material-icons">email</span>
                  </a>
                )}
                {selectedMember.linkedin && (
                  <a
                    href={selectedMember.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
                {selectedMember.twitter && (
                  <a
                    href={selectedMember.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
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
