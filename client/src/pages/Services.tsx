import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';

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
    description: 'We believe the interior should be a natural extension of the exterior. Our interior design team focuses on the "human experience"—how light hits a room, how textures feel, and how the flow of a space improves daily life.',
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
    description: 'We remove the guesswork from the design process. Using cutting-edge rendering technology, we provide hyper-realistic visuals and immersive VR walkthroughs. This allows you to walk through your future space, test materials, and make confident decisions early on.',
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
  const heroAnimation = useScrollAnimation();
  const servicesAnimation = useScrollAnimation();
  const processAnimation = useScrollAnimation();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('/api/services');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setServices(data);
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const toggleExpand = (serviceTitle: string) => {
    setExpandedService(expandedService === serviceTitle ? null : serviceTitle);
  };

  return (
    <div className="pt-20 min-h-screen bg-cream dark:bg-background-dark">
      {/* Intro Header */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-48 h-48 border border-primary/20 rounded-full animate-float hidden lg:block" />
        <div className="absolute bottom-10 left-10 w-32 h-32 border border-accent/20 rounded-full animate-float-delayed hidden lg:block" />
        
        <div 
          ref={heroAnimation.ref}
          className={`max-w-7xl mx-auto relative z-10 transition-all duration-1000 ${heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-6">
              Our Expertise
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-charcoal dark:text-cream mb-6 leading-[1.1]">
              Crafting Visions
              <br />
              into <span className="text-primary">Reality</span>
            </h1>
            <p className="text-lg sm:text-xl text-charcoal/70 dark:text-cream/70 leading-relaxed max-w-2xl">
              At CreateX Architects, we offer a comprehensive suite of architectural and construction services tailored to bring your boldest dreams to life.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-surface-dark">
        <div 
          ref={servicesAnimation.ref}
          className={`max-w-7xl mx-auto transition-all duration-1000 ${servicesAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-6">
              {services.map((s, idx) => {
                const details = serviceDetails[s.title];
                const isExpanded = expandedService === s.title;
                
                return (
                  <div 
                    key={s.id} 
                    className={`group relative bg-cream dark:bg-background-dark rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 ${servicesAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    {/* Hover accent - left side */}
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
                    {/* Hover accent - top side */}
                    <div className="absolute top-0 left-0 h-1 w-full bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    
                    {/* Main Card Content */}
                    <div className="p-8 md:p-10">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                            <span className="material-symbols-outlined text-3xl text-primary group-hover:text-white transition-colors">{s.icon}</span>
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="font-display text-2xl md:text-3xl text-charcoal dark:text-cream mb-3 group-hover:text-primary transition-colors">{s.title}</h3>
                          {details && (
                            <p className="text-accent font-serif italic text-lg mb-3">{details.tagline}</p>
                          )}
                          <p className="text-charcoal/60 dark:text-cream/60 leading-relaxed mb-6">
                            {s.description}
                          </p>
                          
                          {details && (
                            <button 
                              onClick={() => toggleExpand(s.title)}
                              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer"
                            >
                              {isExpanded ? 'Show Less' : 'Learn More'} 
                              <span className={`material-icons text-sm transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                                expand_more
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Expanded Details Section */}
                    {details && (
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="border-t border-charcoal/5 dark:border-cream/5 bg-white dark:bg-surface-dark">
                          <div className="p-8 md:p-10">
                            {/* Description */}
                            <p className="text-charcoal/70 dark:text-cream/70 leading-relaxed mb-10 max-w-4xl">
                              {details.description}
                            </p>
                            
                            {/* Features Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {details.features.map((feature, featureIdx) => (
                                <div key={featureIdx} className="flex items-start gap-4 p-5 bg-cream dark:bg-background-dark rounded-xl group/feature hover:shadow-md transition-all">
                                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="material-icons text-primary text-lg">check</span>
                                  </div>
                                  <div>
                                    <h4 className="font-display text-lg text-charcoal dark:text-cream mb-1 group-hover/feature:text-primary transition-colors">{feature.title}</h4>
                                    <p className="text-charcoal/60 dark:text-cream/60 text-sm leading-relaxed">{feature.text}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            {/* CTA Button */}
                            <div className="mt-10 pt-6 border-t border-charcoal/5 dark:border-cream/5">
                              <Link 
                                to="/contact" 
                                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-medium rounded-full hover:bg-primary-dark hover:shadow-lg transition-all duration-300"
                              >
                                Get Started with {s.title}
                                <span className="material-icons text-sm">arrow_forward</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-background-dark relative overflow-hidden">
        <div 
          ref={processAnimation.ref}
          className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 transition-all duration-1000 ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="lg:col-span-4 h-fit lg:sticky lg:top-32 space-y-8">
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-xs font-medium text-primary uppercase tracking-wider mb-4">
                How We Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-cream leading-tight">
                The Create<span className="text-primary">X</span> Process
              </h2>
            </div>
            <p className="text-charcoal/70 dark:text-cream/70 leading-relaxed">
              Our methodology is rooted in collaboration and precision. We guide you through every phase with transparency and expert insight.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-medium rounded-full hover:bg-primary-dark hover:shadow-lg transition-all duration-300"
            >
              Start Your Project
              <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {[
              { num: '01', title: 'Consultation & Concept', text: 'We begin by listening. Understanding your needs, budget, and site constraints is crucial to forming the initial design concept.', icon: 'chat' },
              { num: '02', title: 'Design Development', text: 'Refining the concept into detailed plans, selecting premium materials, and integrating advanced engineering systems.', icon: 'draw' },
              { num: '03', title: 'Construction & Execution', text: 'Managing the build process with rigorous oversight to ensure the final result matches your vision.', icon: 'construction' },
            ].map((p, i) => (
              <div 
                key={i} 
                className={`group flex flex-col md:flex-row gap-6 md:gap-8 bg-white dark:bg-surface-dark p-8 rounded-2xl hover:shadow-xl transition-all duration-500 ${processAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {p.num}
                </div>
                <div className="flex-grow">
                  <h4 className="font-display text-xl md:text-2xl text-charcoal dark:text-cream mb-3 group-hover:text-primary transition-colors">{p.title}</h4>
                  <p className="text-charcoal/60 dark:text-cream/60 leading-relaxed">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
