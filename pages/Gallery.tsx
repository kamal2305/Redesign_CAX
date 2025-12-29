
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
    <div className="pt-24 min-h-screen">
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-24 flex flex-col items-center text-center">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4">Selected Works</span>
          <h1 className="font-display text-5xl md:text-8xl text-background-dark dark:text-white mb-8">
            Our <span className="text-primary italic">Portfolio</span>
          </h1>
          <div className="w-24 h-px bg-primary/30 mb-8"></div>
          <p className="font-serif text-xl text-gray-600 dark:text-gray-400 max-w-2xl italic">
            Exploring the boundaries between function and form. Each project is a testament to our commitment to timeless design.
          </p>
          
          <div className="mt-16 flex flex-wrap justify-center gap-6 md:gap-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-bold uppercase tracking-widest transition-all pb-2 border-b-2 ${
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProjects.map((p, idx) => (
              <Link 
                to={`/project/${p.id}`}
                key={p.id || idx} 
                className={`group relative overflow-hidden h-[500px] cursor-pointer shadow-xl ${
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
