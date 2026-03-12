import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Project, Service } from '../types';
import { AccentOrbs, DotPattern, MetricCard, SectionHeading, SectionTag, SurfaceCard } from '../components/ui';
import { revealClass, useReveal } from '../hooks/useReveal';

const Home: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [parallax, setParallax] = useState(0);
  const heroReveal = useReveal<HTMLDivElement>(0.1);
  const featuredReveal = useReveal<HTMLDivElement>(0.15);
  const servicesReveal = useReveal<HTMLDivElement>(0.15);
  const processReveal = useReveal<HTMLDivElement>(0.15);

  useEffect(() => {
    const handleScroll = () => setParallax(window.scrollY * 0.08);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectRes, serviceRes] = await Promise.all([
          fetch('/api/projects?featured=true&limit=4'),
          fetch('/api/services'),
        ]);

        const featuredProjects = projectRes.ok ? await projectRes.json() : [];
        const serviceData = serviceRes.ok ? await serviceRes.json() : [];

        setProjects(featuredProjects);
        setServices(serviceData.slice(0, 4));
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <main className="overflow-hidden bg-cream pt-24 text-charcoal dark:bg-background-dark dark:text-cream">
      <section className="relative px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <AccentOrbs />
        <div className="mx-auto max-w-7xl">
          <div
            ref={heroReveal.ref}
            className={`perspective-scene relative grid gap-6 lg:grid-cols-[1.08fr_0.92fr] ${revealClass(heroReveal.isVisible)}`}
          >
            <div
              className="noise-panel rounded-[40px] border border-charcoal/10 bg-white px-6 py-8 shadow-[0_28px_80px_rgba(3,7,24,0.1)] sm:px-8 sm:py-10 lg:px-12 lg:py-14 dark:border-white/10 dark:bg-surface-dark"
              style={{ transform: `translate3d(0, ${parallax * -0.12}px, 0)` }}
            >
              <div className="absolute right-8 top-8 hidden h-24 w-24 rounded-[28px] border border-primary/20 bg-primary/10 lg:block" />
              <SectionTag>Architecture Studio</SectionTag>
              <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.88] sm:text-6xl lg:text-7xl">
                Build the
                <span className="block text-primary">next landmark</span>
                without losing the
                <span className="block">human touch.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/72 dark:text-cream/84">
                CreateX Architects turns residential, commercial, and interior ideas into crafted spaces that feel bold, functional, and grounded in real life.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/gallery" className="rounded-full bg-charcoal px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-primary hover:text-charcoal dark:bg-white dark:text-charcoal">
                  Explore Projects
                </Link>
                <Link to="/contact" className="rounded-full border border-charcoal/15 bg-[#f8f4ea] px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-charcoal transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white dark:border-white/12 dark:bg-white/5 dark:text-cream dark:hover:text-white">
                  Start a Consultation
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <MetricCard value="15+" label="Projects Delivered" />
                <MetricCard value="100%" label="Client Focus" accent="text-[#1434a4]" />
                <MetricCard value="2+" label="Awards Earned" accent="text-[#1a7f5a]" />
              </div>
            </div>

            <div className="grid gap-6" style={{ transform: `translate3d(0, ${parallax * 0.16}px, 0)` }}>
              <SurfaceCard className="depth-card perspective-scene relative overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#0b1730_0%,#1434a4_100%)] p-6 text-white">
                <DotPattern className="opacity-15" />
                <div className="relative z-10 animate-tilt-pan">
                  <div className="mb-10 flex items-start justify-between gap-4">
                    <div className="depth-layer-1">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/65">Vision Board</p>
                      <h2 className="mt-3 font-display text-3xl leading-tight">Miro-inspired energy, tailored for architecture.</h2>
                    </div>
                    <div className="depth-layer-2 rounded-[26px] border border-white/18 bg-white/14 px-4 py-3 text-right backdrop-blur">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/82">Now booking</p>
                      <p className="mt-2 font-semibold">2026 projects</p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="depth-layer-2 rounded-[28px] bg-white text-charcoal p-5 shadow-xl">
                      <p className="text-xs uppercase tracking-[0.24em] text-charcoal/68">Design Stack</p>
                      <div className="mt-4 space-y-3">
                        {['Architecture', 'Interiors', 'Landscape', 'Execution'].map((item) => (
                          <div key={item} className="flex items-center justify-between rounded-2xl bg-[#f5f7fb] px-4 py-3 text-sm font-semibold">
                            <span>{item}</span>
                            <span className="material-icons text-base text-primary">north_east</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="depth-layer-1 rounded-[28px] border border-white/18 bg-white/14 p-5 backdrop-blur">
                      <p className="text-xs uppercase tracking-[0.24em] text-white/84">Studio Notes</p>
                      <p className="mt-4 font-serif text-2xl">“You dream, We create.”</p>
                      <div className="mt-6 space-y-3 text-sm text-white/92">
                        <div className="rounded-2xl bg-white/10 px-4 py-3">Concepts that stay practical.</div>
                        <div className="rounded-2xl bg-white/10 px-4 py-3">Material-led design language.</div>
                        <div className="rounded-2xl bg-white/10 px-4 py-3">Client collaboration from first sketch to handover.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SurfaceCard>

              <div className="grid gap-6 sm:grid-cols-2">
                <SurfaceCard className="depth-card p-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60 dark:text-cream/55">Why clients choose us</p>
                  <p className="mt-4 font-display text-3xl">Clear direction. Layered details. Built-in warmth.</p>
                </SurfaceCard>
                <SurfaceCard className="depth-card bg-[#dfe8f8] p-6 dark:bg-[#10203d]">
                  <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60 dark:text-cream/55">Project rhythm</p>
                  <p className="mt-4 text-sm leading-7 text-charcoal/80 dark:text-cream/78">
                    Strategy, design development, visualization, and execution support presented through a cleaner client journey.
                  </p>
                </SurfaceCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div ref={featuredReveal.ref} className={`mx-auto max-w-7xl ${revealClass(featuredReveal.isVisible)}`}>
          <SectionHeading
            tag="Selected Works"
            title={<>Featured projects with bold form and real-world clarity.</>}
            description="The portfolio keeps your existing project content intact, but frames the best work in a stronger editorial layout."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {loading ? (
              <SurfaceCard className="lg:col-span-12 p-10 text-center">Loading featured projects...</SurfaceCard>
            ) : (
              projects.slice(0, 4).map((project, index) => (
                <Link
                  key={project.id}
                  to={`/project/${project.id}`}
                  className={`group relative overflow-hidden rounded-[32px] ${
                    index === 0 ? 'lg:col-span-7 lg:row-span-2 min-h-[420px]' : 'lg:col-span-5 min-h-[260px]'
                  }`}
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/80 backdrop-blur">
                      {project.category}
                    </span>
                    <h3 className="mt-3 font-display text-3xl">{project.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-white/72">{project.description}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 dark:bg-surface-dark">
        <div ref={servicesReveal.ref} className={`mx-auto max-w-7xl ${revealClass(servicesReveal.isVisible)}`}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              tag="Capabilities"
              title={<>A modular service system that moves from sketch to site.</>}
              description="Every core offering remains on the website, but the experience becomes easier to scan and more premium to explore."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service, index) => (
                <SurfaceCard key={service.id} className={`depth-card p-6 ${index % 2 === 1 ? 'md:translate-y-8' : ''}`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                    <span className="material-symbols-outlined">{service.icon}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/68 dark:text-cream/68">{service.description}</p>
                </SurfaceCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8">
        <div ref={processReveal.ref} className={`mx-auto max-w-7xl ${revealClass(processReveal.isVisible)}`}>
          <SurfaceCard className="overflow-hidden rounded-[40px] bg-[linear-gradient(135deg,#030718_0%,#0b1730_60%,#1434a4_120%)] p-8 text-white sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <SectionTag tone="light">The CreateX Process</SectionTag>
                <h2 className="mt-5 font-display text-4xl sm:text-5xl">3D motion, layered storytelling, and practical delivery.</h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/72">
                  The redesigned site uses depth cards, parallax-inspired composition, and stronger section motion to create a richer journey without changing how users contact or navigate the studio.
                </p>
                <Link to="/contact" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-charcoal transition hover:bg-primary">
                  Book a Meeting
                </Link>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ['01', 'Discover', 'Understand the vision, site, users, and constraints.'],
                  ['02', 'Design', 'Shape form, material, interiors, and visualization.'],
                  ['03', 'Deliver', 'Support execution with practical detail and coordination.'],
                ].map(([step, title, body]) => (
                  <div key={step} className="depth-card rounded-[28px] border border-white/12 bg-white/8 p-5 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.26em] text-white/58">{step}</p>
                    <h3 className="mt-3 font-display text-2xl">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/72">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>
    </main>
  );
};

export default Home;
