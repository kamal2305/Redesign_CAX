
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Urban'];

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
    <div className="pt-20 sm:pt-24 min-h-screen">
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-12 sm:mb-16 md:mb-24 flex flex-col items-center text-center">
          <span className="text-primary font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-3 sm:mb-4">Selected Works</span>
          <h1 className="font-body font-light text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-background-dark dark:text-white tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase mb-4 sm:mb-6 md:mb-8 px-2">
            OUR <span className="text-primary">PORTFOLIO</span>
          </h1>
          <div className="w-16 sm:w-24 h-px bg-primary/30 mb-4 sm:mb-6 md:mb-8"></div>
          <p className="font-serif text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl italic px-2">
            Exploring the boundaries between function and form. Each project is a testament to our commitment to timeless design.
          </p>
          
          <div className="mt-8 sm:mt-12 md:mt-16 flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest transition-all pb-1 sm:pb-2 border-b-2 ${
                  filter === cat 
                    ? 'text-primary border-primary' 
                    : 'text-gray-400 border-transparent hover:text-primary hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="material-icons animate-spin text-primary text-5xl">architecture</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
            {filteredProjects.map((p, idx) => (
              <Link 
                to={`/project/${p.id}`}
                key={p.id || idx} 
                className={`group relative overflow-hidden h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] cursor-pointer shadow-xl ${
                  idx % 4 === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <img 
                  src={p.imageUrl} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  loading="lazy"
                  decoding="async"
                />
                {p.featured && (
                  <div className="absolute top-4 right-4 bg-primary text-background-dark text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-background-dark/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                  <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {p.category}
                  </span>
                  <h3 className="font-display text-3xl text-white mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {p.title}
                  </h3>
                  <p className="text-gray-300 font-light translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200 line-clamp-2">
                    {p.description}
                  </p>
                  {p.location && (
                    <p className="text-gray-400 text-sm flex items-center gap-1 mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-250">
                      <span className="material-icons text-sm text-primary">location_on</span>
                      {p.location}
                    </p>
                  )}
                  <div className="mt-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-300">
                    <span className="px-6 py-2 border border-primary text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-background-dark transition-colors inline-flex items-center gap-2">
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
          <div className="text-center py-20 text-gray-500">No projects found in this category.</div>
        )}
      </section>
    </div>
  );
};

export default Gallery;
