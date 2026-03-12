import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Project } from '../types';
import { SectionTag, SurfaceCard } from '../components/ui';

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
        if (!response.ok) throw new Error('Project not found');
        const data = await response.json();
        setProject(data);

        const allProjectsResponse = await fetch('/api/projects');
        if (allProjectsResponse.ok) {
          const allProjects = await allProjectsResponse.json();
          setRelatedProjects(allProjects.filter((item: Project) => item.category === data.category && item.id !== data.id).slice(0, 3));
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

  const images = project?.images?.length ? project.images : project?.imageUrl ? [project.imageUrl] : [];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-24">
        <span className="material-icons animate-spin text-5xl text-primary">architecture</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 pt-24 text-center">
        <span className="material-icons text-6xl text-charcoal/20 dark:text-cream/20">error_outline</span>
        <h1 className="font-display text-3xl text-charcoal dark:text-cream">Project Not Found</h1>
        <Link to="/gallery" className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white dark:bg-white dark:text-charcoal">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <main className="overflow-hidden bg-cream pt-24 dark:bg-background-dark">
      <section className="px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[40px]">
            <img
              src={images[activeImage] || project.imageUrl}
              alt={project.title}
              className="h-[70vh] w-full cursor-pointer object-cover"
              onClick={() => setLightboxOpen(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent" />
            <button
              onClick={() => navigate(-1)}
              className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/12 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur transition hover:bg-white/20"
            >
              <span className="material-icons text-base">arrow_back</span>
              Back
            </button>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8 lg:p-10">
              <SectionTag tone="light">{project.category}</SectionTag>
              <h1 className="mt-5 font-display text-5xl leading-[0.92] sm:text-6xl">{project.title}</h1>
              {project.location ? <p className="mt-4 text-sm uppercase tracking-[0.22em] text-white/65">{project.location}</p> : null}
            </div>
          </div>
        </div>
      </section>

      {images.length > 1 ? (
        <section className="px-4 pb-8 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl gap-4 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={image + index}
                onClick={() => setActiveImage(index)}
                className={`h-24 w-32 flex-shrink-0 overflow-hidden rounded-[20px] border-2 transition ${
                  activeImage === index ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={image} alt={`${project.title} view ${index + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 dark:bg-surface-dark">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <SurfaceCard className="rounded-[34px] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-primary">About This Project</p>
            <h2 className="mt-4 font-display text-4xl text-charcoal dark:text-cream">Design intent and project overview.</h2>
            <p className="mt-6 text-base leading-8 text-charcoal/72 dark:text-cream/72">{project.description}</p>
            <div className="mt-8 space-y-5 text-sm leading-8 text-charcoal/68 dark:text-cream/68">
              <p>This project exemplifies CreateX Architects' commitment to design solutions that are expressive, functional, and deeply considered.</p>
              <p>The redesign presents the same project content through a stronger editorial layout, making imagery, specifications, and related work easier to explore.</p>
            </div>
          </SurfaceCard>

          <SurfaceCard className="rounded-[34px] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-primary">Project Details</p>
            <div className="mt-6 space-y-5">
              {[
                ['Category', project.category],
                ['Year', project.year?.toString()],
                ['Location', project.location],
                ['Client', project.client],
                ['Area', project.area],
                ['Budget', project.budget],
              ].filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="rounded-[20px] bg-[#f5f7fb] p-4 dark:bg-background-dark">
                  <p className="text-xs uppercase tracking-[0.2em] text-charcoal/45 dark:text-cream/45">{label}</p>
                  <p className="mt-2 text-base text-charcoal dark:text-cream">{value}</p>
                </div>
              ))}
            </div>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-full bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-primary hover:text-charcoal dark:bg-white dark:text-charcoal"
            >
              Start Your Project
            </Link>
          </SurfaceCard>
        </div>
      </section>

      {relatedProjects.length ? (
        <section className="px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-primary">Explore More</p>
                <h2 className="mt-3 font-display text-4xl text-charcoal dark:text-cream">Related Projects</h2>
              </div>
              <Link to="/gallery" className="hidden rounded-full bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white md:inline-flex dark:bg-white dark:text-charcoal">
                View All
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedProjects.map((item) => (
                <Link key={item.id} to={`/project/${item.id}`} className="group">
                  <SurfaceCard className="depth-card overflow-hidden rounded-[30px]">
                    <div className="relative h-[340px] overflow-hidden">
                      <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <p className="text-xs uppercase tracking-[0.22em] text-white/60">{item.category}</p>
                        <h3 className="mt-2 font-display text-3xl">{item.title}</h3>
                      </div>
                    </div>
                  </SurfaceCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {lightboxOpen ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4" onClick={() => setLightboxOpen(false)}>
          <button className="absolute right-6 top-6 text-white/70 transition hover:text-white" onClick={() => setLightboxOpen(false)}>
            <span className="material-icons text-4xl">close</span>
          </button>
          {images.length > 1 ? (
            <>
              <button
                className="absolute left-4 text-white/70 transition hover:text-white md:left-8"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveImage((previous) => (previous === 0 ? images.length - 1 : previous - 1));
                }}
              >
                <span className="material-icons text-4xl">chevron_left</span>
              </button>
              <button
                className="absolute right-4 text-white/70 transition hover:text-white md:right-8"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveImage((previous) => (previous === images.length - 1 ? 0 : previous + 1));
                }}
              >
                <span className="material-icons text-4xl">chevron_right</span>
              </button>
            </>
          ) : null}
          <img
            src={images[activeImage]}
            alt={project.title}
            className="max-h-[90vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </main>
  );
};

export default ProjectDetail;
