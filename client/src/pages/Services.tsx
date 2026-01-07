
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../types';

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
    <div className="pt-20 sm:pt-24 min-h-screen">
      {/* Intro Header */}
      <section className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-gray-200 dark:border-white/5 bg-surface-light dark:bg-background-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 hidden lg:block -skew-x-12 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="text-primary font-bold uppercase tracking-wider sm:tracking-widest text-[10px] sm:text-xs mb-3 sm:mb-4 block">Our Expertise</span>
            <h1 className="font-body font-light text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-background-dark dark:text-white tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase mb-4 sm:mb-6 md:mb-8 leading-tight">
              CRAFTING VISIONS INTO <span className="text-primary">REALITY</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 font-serif leading-relaxed">
              At CreateX Architects, we offer a comprehensive suite of architectural and construction services tailored to bring your boldest dreams to life.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          {loading ? (
             <div className="flex justify-center py-12 sm:py-20">
              <span className="material-icons animate-spin text-primary text-4xl sm:text-5xl">architecture</span>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {services.map((s) => {
                const details = serviceDetails[s.title];
                const isExpanded = expandedService === s.title;
                
                return (
                  <div key={s.id} className="group relative bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden">
                    {/* Top accent bar */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    
                    {/* Main Card Content */}
                    <div className="p-8 md:p-12">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                        {/* Icon */}
                        <div className="flex-shrink-0 text-primary opacity-80 group-hover:opacity-100 transition-opacity">
                          <span className="material-symbols-outlined text-5xl md:text-6xl font-light">{s.icon}</span>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="font-display text-2xl md:text-3xl text-background-dark dark:text-white mb-3 group-hover:text-primary transition-colors">{s.title}</h3>
                          {details && (
                            <p className="text-primary/80 dark:text-primary/70 font-serif italic text-lg mb-3">{details.tagline}</p>
                          )}
                          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-6">
                            {s.description}
                          </p>
                          
                          {details && (
                            <button 
                              onClick={() => toggleExpand(s.title)}
                              className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-background-dark dark:text-white hover:text-primary transition-colors cursor-pointer"
                            >
                              {isExpanded ? 'Show Less' : 'Learn More'} 
                              <span className={`material-icons text-sm ml-2 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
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
                        <div className="border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-background-dark/50">
                          <div className="p-8 md:p-12 pt-8">
                            {/* Description */}
                            <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-4xl">
                              {details.description}
                            </p>
                            
                            {/* Features Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {details.features.map((feature, idx) => (
                                <div key={idx} className="flex items-start gap-4 p-5 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-white/5 hover:border-primary/30 transition-colors group/feature">
                                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="material-icons text-primary text-lg">check</span>
                                  </div>
                                  <div>
                                    <h4 className="font-display text-lg text-background-dark dark:text-white mb-1 group-hover/feature:text-primary transition-colors">{feature.title}</h4>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.text}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            {/* CTA Button */}
                            <div className="mt-10 pt-6 border-t border-gray-100 dark:border-white/5">
                              <Link 
                                to="/contact" 
                                className="inline-flex items-center px-8 py-4 bg-primary text-background-dark font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                              >
                                Get Started with {s.title}
                                <span className="material-icons text-sm ml-3">arrow_forward</span>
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
      <section id="process" className="py-24 px-6 lg:px-8 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4 h-fit lg:sticky lg:top-32 space-y-8">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">How We Work</span>
              <h2 className="font-display text-4xl md:text-5xl text-background-dark dark:text-white leading-tight">
                The Create<span className="text-primary italic">X</span> Process
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 font-light text-lg leading-relaxed">
              Our methodology is rooted in collaboration and precision. We guide you through every phase with transparency and expert insight.
            </p>
            <div className="pt-4">
              <Link to="/contact" className="inline-block px-10 py-4 border border-background-dark dark:border-primary/50 text-background-dark dark:text-white font-bold uppercase tracking-widest text-xs hover:bg-background-dark hover:text-white dark:hover:bg-primary dark:hover:text-background-dark transition-all duration-300">
                Start Your Project
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            {[
              { num: '01', title: 'Consultation & Concept', text: 'We begin by listening. Understanding your needs, budget, and site constraints is crucial to forming the initial design concept.' },
              { num: '02', title: 'Design Development', text: 'Refining the concept into detailed plans, selecting premium materials, and integrating advanced engineering systems.' },
              { num: '03', title: 'Construction & Execution', text: 'Managing the build process with rigorous oversight to ensure the final result matches your vision.' },
            ].map((p, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-10 group bg-gray-50 dark:bg-surface-dark/30 p-8 md:p-10 rounded-2xl border border-transparent hover:border-primary/20 transition-all duration-500">
                <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full border border-primary/20 bg-primary/5 text-primary font-display font-bold text-2xl md:text-3xl group-hover:bg-primary group-hover:text-background-dark transition-all duration-500 shadow-lg">
                  {p.num}
                </div>
                <div className="flex-grow">
                  <h4 className="font-display text-2xl md:text-3xl text-background-dark dark:text-white mb-4 group-hover:text-primary transition-colors">{p.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg font-light">{p.text}</p>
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
