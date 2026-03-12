import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';
import { AccentOrbs, SectionHeading, SectionTag, SurfaceCard } from '../components/ui';
import { revealClass, useReveal } from '../hooks/useReveal';

interface ServiceDetail {
  tagline: string;
  description: string;
  features: { title: string; text: string }[];
}

const serviceDetails: Record<string, ServiceDetail> = {
  'Architectural Design': {
    tagline: 'Transforming visions into functional, iconic structures.',
    description: "Our architectural design service is the heartbeat of what we do. We don't just design buildings; we create environments that inspire. Whether it's a bespoke private residence or a sprawling commercial complex, we balance aesthetic beauty with structural integrity and sustainability.",
    features: [
      { title: 'Concept Development', text: 'Translating your initial ideas into sketches and schematic designs.' },
      { title: 'Feasibility Studies', text: 'Analyzing site constraints and local zoning to ensure project viability.' },
      { title: 'Sustainable Integration', text: 'Utilizing passive design and eco-friendly materials to reduce carbon footprints.' },
      { title: 'BIM (Building Information Modeling)', text: 'Leveraging high-level data to ensure precision during the design phase.' },
    ],
  },
  'Construction Management': {
    tagline: 'Delivering excellence through rigorous oversight and transparency.',
    description: 'The bridge between a drawing and a finished building is complex. Our construction management team acts as your advocate, ensuring that every contractor, timeline, and material meets our high standards. We focus on risk mitigation to keep your project on track and under budget.',
    features: [
      { title: 'Project Scheduling', text: 'Precise timelines to ensure milestones are met without delays.' },
      { title: 'Budget Oversight', text: 'Strict financial management to prevent cost overruns.' },
      { title: 'Quality Control', text: 'Regular on-site inspections to maintain craftsmanship standards.' },
      { title: 'Vendor Coordination', text: 'Managing all subcontractors and material procurement seamlessly.' },
    ],
  },
  'Interior Design': {
    tagline: 'Curating spaces that harmonize with the soul of the architecture.',
    description: 'We believe the interior should be a natural extension of the exterior. Our interior design team focuses on the "human experience" how light hits a room, how textures feel, and how the flow of a space improves daily life.',
    features: [
      { title: 'Spatial Planning', text: 'Optimizing layouts for better ergonomics and movement.' },
      { title: 'Material Selection', text: 'Sourcing premium finishes, lighting, and textiles.' },
      { title: 'Custom Cabinetry & Millwork', text: 'Designing bespoke furniture solutions tailored to the space.' },
      { title: 'Lighting Design', text: 'Creating atmospheres that shift from functional to ambient.' },
    ],
  },
  'Urban Planning': {
    tagline: 'Designing for community, connectivity, and the future.',
    description: 'Our urban planning services look at the bigger picture. We develop strategies for neighborhood growth that integrate green spaces, transportation, and public infrastructure. Our goal is to create resilient communities that remain vibrant for generations.',
    features: [
      { title: 'Master Planning', text: 'Designing large-scale developments with a focus on long-term growth.' },
      { title: 'Infrastructure Design', text: 'Coordinating utilities and transport links with the landscape.' },
      { title: 'Public Space Design', text: 'Creating parks and plazas that foster social interaction.' },
      { title: 'Regulatory Compliance', text: 'Navigating complex government permits and environmental codes.' },
    ],
  },
  'Renovation & Restoration': {
    tagline: 'Preserving history through modern innovation.',
    description: 'Breathing new life into old structures requires a delicate touch. We specialize in updating historical or aging buildings to modern standards of safety and comfort while meticulously preserving the character and stories that make them unique.',
    features: [
      { title: 'Structural Assessments', text: 'Evaluating the health of existing foundations and frames.' },
      { title: 'Adaptive Reuse', text: 'Converting old warehouses or heritage sites into modern offices or homes.' },
      { title: 'Historical Preservation', text: 'Using specialized techniques to restore original architectural details.' },
      { title: 'Energy Retrofitting', text: 'Upgrading older buildings with modern insulation and HVAC systems.' },
    ],
  },
  '3D Visualization': {
    tagline: 'Experience your project before the first stone is laid.',
    description: 'We remove the guesswork from the design process. Using cutting-edge rendering technology, we provide hyper-realistic visuals and immersive walkthroughs so you can make confident decisions earlier.',
    features: [
      { title: 'Photorealistic Renderings', text: 'High-fidelity images that show exactly how light and materials interact.' },
      { title: 'Animation & Flythroughs', text: 'Cinematic video tours that bring the project to life for stakeholders.' },
      { title: 'Shadow & Lighting Analysis', text: 'Simulating real-world sun patterns for better energy planning.' },
    ],
  },
};

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const heroReveal = useReveal<HTMLDivElement>(0.12);
  const servicesReveal = useReveal<HTMLDivElement>(0.1);
  const processReveal = useReveal<HTMLDivElement>(0.12);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('/api/services');
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        setServices(await response.json());
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <main className="overflow-hidden bg-cream pt-24 dark:bg-background-dark">
      <section className="relative px-4 pb-8 pt-8 sm:px-6 lg:px-8">
        <AccentOrbs />
        <div ref={heroReveal.ref} className={`mx-auto max-w-7xl ${revealClass(heroReveal.isVisible)}`}>
          <SurfaceCard className="rounded-[40px] p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
              <div>
                <SectionTag>Our Expertise</SectionTag>
                <h1 className="mt-6 font-display text-5xl leading-[0.9] text-charcoal sm:text-6xl dark:text-cream">
                  A clearer service architecture
                  <span className="block text-primary">for every project stage.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/68 dark:text-cream/68">
                  CreateX Architects offers a comprehensive suite of architecture, interiors, planning, and execution services. The redesign makes them easier to understand while keeping every existing service intact.
                </p>
              </div>
              <div className="perspective-scene grid gap-4 sm:grid-cols-2">
                {['Concept to execution', '3D-rich storytelling', 'Client-first process', 'Buildable solutions'].map((item, index) => (
                  <SurfaceCard key={item} className={`depth-card p-5 ${index === 1 || index === 3 ? 'sm:translate-y-8' : ''}`}>
                    <p className="text-xs uppercase tracking-[0.24em] text-primary">0{index + 1}</p>
                    <p className="mt-3 font-display text-2xl text-charcoal dark:text-cream">{item}</p>
                  </SurfaceCard>
                ))}
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 dark:bg-surface-dark">
        <div ref={servicesReveal.ref} className={`mx-auto max-w-7xl ${revealClass(servicesReveal.isVisible)}`}>
          <SectionHeading
            tag="Service Board"
            title={<>Explore the full CreateX service stack.</>}
            description="Each offering keeps its original content and can still expand for more detail, now within a more structured and premium interface."
          />
          {loading ? (
            <SurfaceCard className="mt-10 p-10 text-center">Loading services...</SurfaceCard>
          ) : (
            <div className="mt-10 space-y-5">
              {services.map((service, index) => {
                const details = serviceDetails[service.title];
                const isExpanded = expandedService === service.title;

                return (
                  <SurfaceCard key={service.id} className={`overflow-hidden rounded-[34px] ${index % 2 === 1 ? 'lg:translate-x-8' : ''}`}>
                    <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[88px_1fr_auto] lg:items-start">
                      <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-primary/12 text-primary">
                        <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-3xl text-charcoal dark:text-cream">{service.title}</h3>
                        {details ? <p className="mt-2 font-serif text-xl text-primary">{details.tagline}</p> : null}
                        <p className="mt-4 max-w-3xl text-sm leading-8 text-charcoal/70 dark:text-cream/70">{service.description}</p>
                      </div>
                      {details ? (
                        <button
                          type="button"
                          onClick={() => setExpandedService(isExpanded ? null : service.title)}
                          className="inline-flex h-fit items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-primary hover:text-charcoal dark:bg-white dark:text-charcoal"
                        >
                          {isExpanded ? 'Hide details' : 'Learn more'}
                          <span className={`material-icons text-base transition-transform ${isExpanded ? 'rotate-180' : ''}`}>expand_more</span>
                        </button>
                      ) : null}
                    </div>
                    {details && isExpanded ? (
                      <div className="border-t border-charcoal/8 bg-[#f7f9fc] px-6 py-6 dark:border-white/10 dark:bg-background-dark sm:px-8">
                        <p className="max-w-4xl text-sm leading-8 text-charcoal/72 dark:text-cream/72">{details.description}</p>
                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                          {details.features.map((feature) => (
                            <div key={feature.title} className="rounded-[24px] bg-white p-5 dark:bg-surface-dark">
                              <p className="text-xs uppercase tracking-[0.22em] text-primary">{feature.title}</p>
                              <p className="mt-3 text-sm leading-7 text-charcoal/68 dark:text-cream/68">{feature.text}</p>
                            </div>
                          ))}
                        </div>
                        <Link to="/contact" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-primary-dark">
                          Get Started with {service.title}
                        </Link>
                      </div>
                    ) : null}
                  </SurfaceCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div ref={processReveal.ref} className={`mx-auto max-w-7xl ${revealClass(processReveal.isVisible)}`}>
          <SurfaceCard className="rounded-[40px] bg-charcoal p-8 text-white sm:p-10 lg:p-12 dark:bg-[#0b1730]">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <SectionHeading
                tag="How We Work"
                title={<>The CreateX process stays collaborative from day one.</>}
                description="The redesigned services page supports a more guided client journey without changing the underlying inquiry flow."
                tone="light"
                className="[&_h2]:text-white [&_p]:text-white/72"
              />
              <div className="grid gap-4">
                {[
                  ['01', 'Consultation & Concept', 'We start by understanding your vision, budget, and site context.'],
                  ['02', 'Design Development', 'Ideas evolve into coordinated plans, material direction, and visual storytelling.'],
                  ['03', 'Construction & Execution', 'We support delivery with oversight, clarity, and practical coordination.'],
                ].map(([step, title, body]) => (
                  <div key={step} className="depth-card rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/55">{step}</p>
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

export default Services;
