import React, { useEffect, useState } from 'react';
import { TeamMember } from '../types';
import { AccentOrbs, MetricCard, SectionHeading, SectionTag, SurfaceCard } from '../components/ui';
import { revealClass, useReveal } from '../hooks/useReveal';

const resolveAssetUrl = (url: string): string => {
  if (!url || url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
  const base = import.meta.env.BASE_URL || '/';
  return url.startsWith('/') && base.endsWith('/') ? `${base}${url.slice(1)}` : `${base}${url}`;
};

const About: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [parallax, setParallax] = useState(0);
  const heroReveal = useReveal<HTMLDivElement>(0.12);
  const storyReveal = useReveal<HTMLDivElement>(0.14);
  const teamReveal = useReveal<HTMLDivElement>(0.1);
  const valuesReveal = useReveal<HTMLDivElement>(0.12);

  useEffect(() => {
    const handleScroll = () => setParallax(window.scrollY * 0.06);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await fetch('/api/team');
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        setTeam(await response.json());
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
    <main className="overflow-hidden bg-cream pt-24 dark:bg-background-dark">
      <section className="relative px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <AccentOrbs />
        <div ref={heroReveal.ref} className={`mx-auto max-w-7xl ${revealClass(heroReveal.isVisible)}`}>
          <SurfaceCard className="overflow-hidden rounded-[40px] p-8 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div style={{ transform: `translate3d(0, ${parallax * -0.1}px, 0)` }}>
                <SectionTag>Our Story</SectionTag>
                <h1 className="mt-6 font-display text-5xl leading-[0.9] text-charcoal sm:text-6xl dark:text-cream">
                  Designing spaces
                  <span className="block text-primary">with clarity, warmth,</span>
                  and staying power.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/72 dark:text-cream/84">
                  CreateX Architects was built to bridge expressive design with practical delivery. The studio focuses on residential, commercial, landscape, and interior environments that feel intentional from the first concept through the final handover.
                </p>
              </div>
              <div className="perspective-scene grid gap-4 sm:grid-cols-2" style={{ transform: `translate3d(0, ${parallax * 0.12}px, 0)` }}>
                <SurfaceCard className="depth-card bg-[#dfe8f8] p-6 dark:bg-[#10203d]">
                  <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60 dark:text-cream/55">Studio mindset</p>
                  <p className="mt-4 font-serif text-3xl text-charcoal dark:text-cream">Functional engineering meets artistic expression.</p>
                </SurfaceCard>
                <SurfaceCard className="depth-card bg-charcoal p-6 text-white dark:border-white/10">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/76">Focus</p>
                  <p className="mt-4 text-sm leading-7 text-white/90">
                    Sustainable design, aesthetic precision, and collaborative problem-solving across every phase.
                  </p>
                </SurfaceCard>
                <MetricCard value="15+" label="Projects" />
                <MetricCard value="1+" label="Years" accent="text-[#1434a4]" />
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div ref={storyReveal.ref} className={`mx-auto max-w-7xl ${revealClass(storyReveal.isVisible)}`}>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <SurfaceCard className="rounded-[36px] p-8 sm:p-10">
              <SectionHeading
                tag="Legacy"
                title={<>A young studio with a clear design voice.</>}
                description="Founded in 2024, CreateX Architects set out to create a more connected design process where lines on paper translate into meaningful day-to-day experiences."
              />
              <div className="mt-8 space-y-5 text-sm leading-8 text-charcoal/72 dark:text-cream/72">
                <p>In a short time, the studio has developed a body of work spanning residential homes, commercial spaces, and design-led environments shaped by sustainability and client collaboration.</p>
                <p>Every project is approached as a system, balancing architecture, interiors, landscape, and execution strategy so the final result feels cohesive rather than assembled.</p>
                <p>The redesign keeps that story intact while presenting it through a stronger editorial rhythm and a more premium visual structure.</p>
              </div>
            </SurfaceCard>
            <div className="grid gap-5">
              {[
                ['Innovation', 'We push concepts forward while staying grounded in usability, budget, and buildability.'],
                ['Sustainability', 'Long-term ecological thinking informs material, form, and planning decisions.'],
                ['Collaboration', 'Clients are part of the journey from early exploration through final execution.'],
              ].map(([title, body], index) => (
                <SurfaceCard key={title} className={`depth-card p-6 ${index === 1 ? 'md:translate-x-8' : ''}`}>
                  <p className="text-xs uppercase tracking-[0.24em] text-primary">{title}</p>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70 dark:text-cream/70">{body}</p>
                </SurfaceCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 dark:bg-surface-dark">
        <div ref={teamReveal.ref} className={`mx-auto max-w-7xl ${revealClass(teamReveal.isVisible)}`}>
          <SectionHeading
            tag="The Team"
            title={<>Meet the minds shaping CreateX.</>}
            description="The existing team data remains API-driven and fully intact. The redesign reframes it into a stronger, more tactile studio presentation."
          />
          {loading ? (
            <SurfaceCard className="mt-10 p-10 text-center">Loading team members...</SurfaceCard>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className={`group text-left ${index % 2 === 1 ? 'lg:translate-y-8' : ''}`}
                >
                  <SurfaceCard className="overflow-hidden rounded-[30px]">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={resolveAssetUrl(member.imageUrl)}
                        alt={member.name}
                        className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-2xl text-charcoal group-hover:text-primary dark:text-cream">{member.name}</h3>
                      <p className="mt-1 text-sm text-primary">{member.role}</p>
                      {member.experience ? (
                        <p className="mt-3 text-xs uppercase tracking-[0.22em] text-charcoal/45 dark:text-cream/45">{member.experience} experience</p>
                      ) : null}
                    </div>
                  </SurfaceCard>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div ref={valuesReveal.ref} className={`mx-auto max-w-7xl ${revealClass(valuesReveal.isVisible)}`}>
          <SectionHeading
            tag="Values"
            title={<>A design approach built on depth, not decoration.</>}
            description="The site visuals become more expressive, but the studio promise remains the same: beautiful work that is also thoughtful, durable, and human-centered."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['Human-centered', 'Spaces are designed around how people move, gather, work, and live.'],
              ['Detail-led', 'Materials, proportions, and transitions matter just as much as the overall form.'],
              ['Holistic', 'Architecture, interiors, landscape, and execution should feel like one system.'],
            ].map(([title, body]) => (
              <SurfaceCard key={title} className="depth-card p-6 text-center">
                <p className="text-xs uppercase tracking-[0.24em] text-primary">{title}</p>
                <p className="mt-4 text-sm leading-7 text-charcoal/70 dark:text-cream/70">{body}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      {selectedMember ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/88 p-4 backdrop-blur-sm" onClick={() => setSelectedMember(null)}>
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[32px] bg-white shadow-2xl dark:bg-surface-dark" onClick={(event) => event.stopPropagation()}>
            <div className="grid md:grid-cols-[0.85fr_1.15fr]">
              <div className="aspect-[4/5] md:aspect-auto">
                <img src={resolveAssetUrl(selectedMember.imageUrl)} alt={selectedMember.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 sm:p-8">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/6 text-charcoal transition hover:bg-primary hover:text-white dark:bg-white/10 dark:text-cream"
                >
                  <span className="material-icons">close</span>
                </button>
                <p className="mt-6 text-xs uppercase tracking-[0.24em] text-primary">{selectedMember.role}</p>
                <h2 className="mt-3 font-display text-4xl text-charcoal dark:text-cream">{selectedMember.name}</h2>
                {selectedMember.bio ? <p className="mt-4 text-sm leading-8 text-charcoal/72 dark:text-cream/72">{selectedMember.bio}</p> : null}
                <div className="mt-6 space-y-3 text-sm text-charcoal/72 dark:text-cream/72">
                  {selectedMember.experience ? <p><strong>Experience:</strong> {selectedMember.experience}</p> : null}
                  {selectedMember.education ? <p><strong>Education:</strong> {selectedMember.education}</p> : null}
                </div>
                {selectedMember.specializations?.length ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedMember.specializations.map((specialization) => (
                      <span key={specialization} className="rounded-full bg-primary/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-primary">
                        {specialization}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
};

export default About;
