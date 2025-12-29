import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Project } from '../types';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await fetch(`/api/projects/${id}`);
        if (!response.ok) {
          throw new Error('Project not found');
        }
        const data = await response.json();
        setProject(data);

        // Fetch related projects in the same category
        const allProjectsResponse = await fetch('/api/projects');
        if (allProjectsResponse.ok) {
          const allProjects = await allProjectsResponse.json();
          const related = allProjects
            .filter((p: Project) => p.category === data.category && p.id !== data.id)
            .slice(0, 3);
          setRelatedProjects(related);
        }
      } catch (error) {
        console.error('Error fetching project:', error);
        setProject(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  const images = project?.images && project.images.length > 0 
    ? project.images 
    : project?.imageUrl 
      ? [project.imageUrl] 
      : [];

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <span className="material-icons animate-spin text-primary text-5xl">architecture</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center gap-6">
        <span className="material-icons text-6xl text-gray-300 dark:text-gray-700">error_outline</span>
        <h1 className="text-2xl font-display text-gray-800 dark:text-white">Project Not Found</h1>
        <Link to="/gallery" className="text-primary hover:underline">
          ← Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img 
          src={images[activeImage] || project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover cursor-pointer transition-transform duration-700"
          onClick={() => setLightboxOpen(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-8 left-8 z-10 flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
        >
          <span className="material-icons group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="text-sm uppercase tracking-widest">Back</span>
        </button>

        {/* Project Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-4 block">
            {project.category}
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white mb-4">
            {project.title}
          </h1>
          {project.location && (
            <p className="text-white/70 flex items-center gap-2 text-lg">
              <span className="material-icons text-primary">location_on</span>
              {project.location}
            </p>
          )}
        </div>
      </section>

      {/* Image Gallery Thumbnails */}
      {images.length > 1 && (
        <section className="bg-surface-light dark:bg-surface-dark py-6 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex gap-4 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`flex-shrink-0 w-24 h-16 md:w-32 md:h-20 overflow-hidden rounded transition-all ${
                  activeImage === idx 
                    ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface-light dark:ring-offset-surface-dark' 
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Project Details */}
      <section className="py-16 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl text-gray-900 dark:text-white mb-6">
              About This Project
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              {project.description}
            </p>
            
            {/* Additional Description */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-400">
                This project exemplifies our commitment to innovative design and exceptional craftsmanship. 
                Working closely with our client, we developed a comprehensive solution that addresses both 
                aesthetic aspirations and functional requirements.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Every detail was carefully considered to create spaces that inspire and endure. From material 
                selection to spatial planning, our team brought together expertise in architecture, engineering, 
                and design to deliver a truly remarkable result.
              </p>
            </div>
          </div>

          {/* Project Specifications */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-white/5 sticky top-32">
              <h3 className="font-display text-xl text-gray-900 dark:text-white mb-6 pb-4 border-b border-gray-100 dark:border-white/10">
                Project Details
              </h3>
              
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Category</span>
                  <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">{project.category}</p>
                </div>
                
                {project.year && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Year</span>
                    <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">{project.year}</p>
                  </div>
                )}
                
                {project.location && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Location</span>
                    <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">{project.location}</p>
                  </div>
                )}
                
                {project.client && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Client</span>
                    <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">{project.client}</p>
                  </div>
                )}
                
                {project.area && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Area</span>
                    <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">{project.area}</p>
                  </div>
                )}
                
                {project.budget && (
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">Budget</span>
                    <p className="text-lg font-medium text-primary mt-1">{project.budget}</p>
                  </div>
                )}
              </div>

              <Link
                to="/contact"
                className="mt-8 block w-full text-center py-4 bg-primary text-background-dark font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 px-6 lg:px-8 bg-surface-light dark:bg-surface-dark">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <span className="text-primary text-xs font-bold uppercase tracking-widest">Explore More</span>
                <h2 className="font-display text-3xl text-gray-900 dark:text-white mt-2">
                  Related Projects
                </h2>
              </div>
              <Link
                to="/gallery"
                className="hidden md:flex items-center gap-2 text-primary hover:gap-4 transition-all"
              >
                View All <span className="material-icons">arrow_forward</span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProjects.map((p) => (
                <Link
                  key={p.id}
                  to={`/project/${p.id}`}
                  className="group relative overflow-hidden h-[350px] shadow-xl"
                >
                  <img 
                    src={p.imageUrl} 
                    alt={p.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">
                      {p.category}
                    </span>
                    <h3 className="font-display text-2xl text-white">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <span className="material-icons text-4xl">close</span>
          </button>
          
          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImage(prev => prev === 0 ? images.length - 1 : prev - 1);
                }}
              >
                <span className="material-icons text-4xl">chevron_left</span>
              </button>
              <button
                className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImage(prev => prev === images.length - 1 ? 0 : prev + 1);
                }}
              >
                <span className="material-icons text-4xl">chevron_right</span>
              </button>
            </>
          )}
          
          <img 
            src={images[activeImage]}
            alt={project.title}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          
          {images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImage === idx ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
