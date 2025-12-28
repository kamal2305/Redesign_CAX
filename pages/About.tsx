
import React, { useState, useEffect } from 'react';
import { TeamMember } from '../types';

const About: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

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
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Office" 
            className="w-full h-full object-cover" 
            src="https://picsum.photos/seed/office/1920/1080" 
          />
          <div className="absolute inset-0 bg-background-dark/80 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="block text-primary text-xs font-bold uppercase tracking-[0.3em] mb-4">Our Story</span>
          <h1 className="font-display text-5xl md:text-7xl text-white font-medium mb-6">
            Designing the <span className="italic font-light text-primary">Extraordinary</span>
          </h1>
          <p className="font-serif text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            We don't just build structures; we craft environments that inspire, endure, and elevate the human experience.
          </p>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display text-4xl text-gray-900 dark:text-white mb-8">A Legacy of <br/><span className="text-primary italic">Innovation</span></h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed font-light text-lg">
              <p>Founded in 2024, CreateX Architects began with a simple yet ambitious vision: to bridge the gap between functional engineering and artistic expression.</p>
              <p>In our journey, we have evolved into a multidisciplinary firm known for our commitment to sustainable design and aesthetic precision.</p>
              <p>Our portfolio spans residential masterpieces, commercial landmarks, and cultural hubs. We believe that every line drawn on paper should translate into a meaningful interaction in the real world.</p>
            </div>
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-200 dark:border-white/10">
              <div>
                <span className="block text-4xl font-display text-primary font-bold">15+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 mt-1">Projects</span>
              </div>
              <div>
                <span className="block text-4xl font-display text-primary font-bold">1</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 mt-1">Year</span>
              </div>
              <div>
                <span className="block text-4xl font-display text-primary font-bold">2+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 mt-1">Awards</span>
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
        </div>
        {loading ? (
          <div className="flex justify-center">
            <span className="material-icons animate-spin text-primary text-4xl">architecture</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member) => (
              <div key={member.id} className="group">
                <div className="relative aspect-[3/4] bg-gray-100 dark:bg-white/5 mb-6 overflow-hidden rounded-sm border border-transparent dark:border-white/5 group-hover:border-primary/30 transition-all">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-display font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">{member.name}</h3>
                <p className="text-sm text-primary uppercase tracking-widest mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default About;
