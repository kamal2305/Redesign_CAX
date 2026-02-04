import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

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

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Urban'];
  const heroAnimation = useScrollAnimation();
  const galleryAnimation = useScrollAnimation();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-20 min-h-screen bg-cream dark:bg-background-dark">
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div 
          ref={heroAnimation.ref}
          className={`mb-16 sm:mb-20 flex flex-col items-center text-center transition-all duration-1000 ${heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-6">
            Selected Works
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-charcoal dark:text-cream mb-6 leading-[1.1]">
            Our <span className="text-primary">Portfolio</span>
          </h1>
          <p className="font-serif text-lg sm:text-xl text-charcoal/70 dark:text-cream/70 max-w-2xl italic mb-12">
            Exploring the boundaries between function and form. Each project is a testament to our commitment to timeless design.
          </p>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white dark:bg-surface-dark text-charcoal/70 dark:text-cream/70 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div ref={galleryAnimation.ref}>
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProjects.map((p, idx) => (
                <Link 
                  to={`/project/${p.id}`}
                  key={p.id || idx} 
                  className={`group relative overflow-hidden rounded-2xl h-[350px] sm:h-[400px] lg:h-[450px] cursor-pointer ${
                    idx % 4 === 1 ? 'lg:col-span-2' : ''
                  } ${galleryAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <img 
                    src={p.imageUrl} 
                    alt={p.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    loading="lazy"
                    decoding="async"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  
                  {/* Featured Badge */}
                  {p.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1.5 bg-accent text-white text-xs font-medium rounded-full flex items-center gap-1">
                      <span className="material-icons text-sm">star</span>
                      Featured
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-sm text-primary text-xs font-medium rounded-full mb-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {p.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      {p.title}
                    </h3>
                    <p className="text-white/70 line-clamp-2 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      {p.description}
                    </p>
                    {p.location && (
                      <p className="flex items-center gap-1 text-white/60 text-sm mt-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                        <span className="material-icons text-sm text-primary">location_on</span>
                        {p.location}
                      </p>
                    )}
                    <div className="mt-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                      <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium rounded-full hover:bg-primary hover:border-primary transition-colors">
                        View Project
                        <span className="material-icons text-sm">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loading && filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <span className="material-icons text-5xl text-charcoal/20 dark:text-cream/20 mb-4">folder_off</span>
              <p className="text-charcoal/50 dark:text-cream/50">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
