import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import { AccentOrbs, SectionHeading, SectionTag, SurfaceCard } from '../components/ui';
import { revealClass, useReveal } from '../hooks/useReveal';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Urban'];
  const heroReveal = useReveal<HTMLDivElement>(0.12);
  const galleryReveal = useReveal<HTMLDivElement>(0.08);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        setProjects(await response.json());
      } catch (error) {
        console.error('Error fetching projects:', error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <main className="overflow-hidden bg-cream pt-24 dark:bg-background-dark">
      <section className="relative px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <AccentOrbs />
        <div ref={heroReveal.ref} className={`mx-auto max-w-7xl ${revealClass(heroReveal.isVisible)}`}>
          <SurfaceCard className="rounded-[40px] p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <SectionTag>Selected Works</SectionTag>
                <h1 className="mt-6 font-display text-5xl leading-[0.9] text-charcoal sm:text-6xl dark:text-cream">
                  A portfolio wall
                  <span className="block text-primary">with stronger story flow.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/68 dark:text-cream/68">
                  The redesign keeps every project route and content source intact, while upgrading the gallery into a cleaner, more immersive browsing experience.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <SurfaceCard className="depth-card bg-[#dce6f6] p-6 dark:bg-[#10203d]">
                  <p className="text-xs uppercase tracking-[0.24em] text-charcoal/45 dark:text-cream/45">Better browsing</p>
                  <p className="mt-4 font-display text-3xl text-charcoal dark:text-cream">Faster filtering and a more premium card grid.</p>
                </SurfaceCard>
                <SurfaceCard className="depth-card p-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-primary">Project detail ready</p>
                  <p className="mt-4 text-sm leading-7 text-charcoal/70 dark:text-cream/70">Each card still routes directly into the existing project detail experience.</p>
                </SurfaceCard>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 dark:bg-surface-dark">
        <div ref={galleryReveal.ref} className={`mx-auto max-w-7xl ${revealClass(galleryReveal.isVisible)}`}>
          <SectionHeading
            tag="Project Archive"
            title={<>Browse work by category, then dive into the details.</>}
            description="The category filtering behavior is preserved and simply reframed inside a more editorial layout."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  filter === category
                    ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal'
                    : 'bg-[#f4f7fb] text-charcoal hover:bg-primary hover:text-white dark:bg-background-dark dark:text-cream'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          {loading ? (
            <SurfaceCard className="mt-10 p-10 text-center">Loading projects...</SurfaceCard>
          ) : filteredProjects.length === 0 ? (
            <SurfaceCard className="mt-10 p-10 text-center">No projects found in this category.</SurfaceCard>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <Link
                  key={project.id}
                  to={`/project/${project.id}`}
                  className={`${index % 5 === 0 ? 'xl:col-span-2' : ''} group`}
                >
                  <SurfaceCard className="depth-card overflow-hidden rounded-[32px]">
                    <div className={`relative overflow-hidden ${index % 5 === 0 ? 'h-[420px]' : 'h-[360px]'}`}>
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />
                      <div className="absolute left-5 top-5 flex items-center gap-2">
                        <span className="rounded-full bg-white/12 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white backdrop-blur">
                          {project.category}
                        </span>
                        {project.featured ? (
                          <span className="rounded-full bg-primary px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white">
                            Featured
                          </span>
                        ) : null}
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <h3 className="font-display text-3xl">{project.title}</h3>
                        <p className="mt-2 max-w-xl text-sm leading-7 text-white/74">{project.description}</p>
                        {project.location ? <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/60">{project.location}</p> : null}
                      </div>
                    </div>
                  </SurfaceCard>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Gallery;
