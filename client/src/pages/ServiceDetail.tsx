import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

interface ServiceInfo {
  title: string;
  icon: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  features: { title: string; description: string }[];
}

const serviceData: Record<string, ServiceInfo> = {
  'architectural-design': {
    title: 'Architectural Design',
    icon: 'architecture',
    metaTitle: 'Modern Architects | Sustainable Luxury Home & Commercial Design',
    metaDescription: 'Award-winning residential design & commercial architectural services. Best architects for sustainable luxury homes. From concept to BIM precision. Get a free consultation today!',
    description: "Transforming visions into functional, iconic structures. Our architectural design service is the heartbeat of what we do. We don't just design buildings; we create environments that inspire. Whether it's a bespoke private residence or a sprawling commercial complex, we balance aesthetic beauty with structural integrity and sustainability.",
    features: [
      {
        title: 'Concept Development',
        description: 'Translating your initial ideas into sketches and schematic designs.'
      },
      {
        title: 'Feasibility Studies',
        description: 'Analyzing site constraints and local zoning to ensure project viability.'
      },
      {
        title: 'Sustainable Integration',
        description: 'Utilizing passive design and eco-friendly materials to reduce carbon footprints.'
      },
      {
        title: 'BIM (Building Information Modeling)',
        description: 'Leveraging high-level data to ensure precision during the design phase.'
      }
    ]
  },
  'construction-management': {
    title: 'Construction Management',
    icon: 'construction',
    metaTitle: 'Construction Project Management | Timeline & Budget Experts',
    metaDescription: 'Trusted general contractor & building manager for high-end residential projects. Construction timeline and budget oversight you can rely on. Quality control guaranteed.',
    description: 'Delivering excellence through rigorous oversight and transparency. The bridge between a drawing and a finished building is complex. Our construction management team acts as your advocate, ensuring that every contractor, timeline, and material meets our high standards. We focus on risk mitigation to keep your project on track and under budget.',
    features: [
      {
        title: 'Project Scheduling',
        description: 'Precise timelines to ensure milestones are met without delays.'
      },
      {
        title: 'Budget Oversight',
        description: 'Strict financial management to prevent cost overruns.'
      },
      {
        title: 'Quality Control',
        description: 'Regular on-site inspections to maintain craftsmanship standards.'
      },
      {
        title: 'Vendor Coordination',
        description: 'Managing all subcontractors and material procurement seamlessly.'
      }
    ]
  },
  'interior-design': {
    title: 'Interior Design',
    icon: 'chair',
    metaTitle: 'Luxury Interior Design | Custom Furniture & Spatial Planning',
    metaDescription: 'Transform your space with our interior decorator experts. Interior design for modern office spaces & homes. Custom furniture and spatial planning services. Book now!',
    description: 'Curating spaces that harmonize with the soul of the architecture. We believe the interior should be a natural extension of the exterior. Our interior design team focuses on the "human experience"—how light hits a room, how textures feel, and how the flow of a space improves daily life.',
    features: [
      {
        title: 'Spatial Planning',
        description: 'Optimizing layouts for better ergonomics and movement.'
      },
      {
        title: 'Material Selection',
        description: 'Sourcing premium finishes, lighting, and textiles.'
      },
      {
        title: 'Custom Cabinetry & Millwork',
        description: 'Designing bespoke furniture solutions tailored to the space.'
      },
      {
        title: 'Lighting Design',
        description: 'Creating atmospheres that shift from functional to ambient.'
      }
    ]
  },
  'urban-planning': {
    title: 'Urban Planning',
    icon: 'location_city',
    metaTitle: 'Urban Design & Community Planning | Master Planning Experts',
    metaDescription: 'Sustainable urban planning strategies for developers. Master planning for mixed-use developments. Creating resilient communities with smart infrastructure design.',
    description: 'Designing for community, connectivity, and the future. Our urban planning services look at the bigger picture. We develop strategies for neighborhood growth that integrate green spaces, transportation, and public infrastructure. Our goal is to create resilient communities that remain vibrant for generations.',
    features: [
      {
        title: 'Master Planning',
        description: 'Designing large-scale developments with a focus on long-term growth.'
      },
      {
        title: 'Infrastructure Design',
        description: 'Coordinating utilities and transport links with the landscape.'
      },
      {
        title: 'Public Space Design',
        description: 'Creating parks and plazas that foster social interaction.'
      },
      {
        title: 'Regulatory Compliance',
        description: 'Navigating complex government permits and environmental codes.'
      }
    ]
  },
  'renovation-and-restoration': {
    title: 'Renovation & Restoration',
    icon: 'home_repair_service',
    metaTitle: 'Historical Building Restoration | Home Remodeling Experts',
    metaDescription: 'Historical building restoration experts you can trust. Adaptive reuse for old industrial structures. Energy-efficient upgrades while preserving character. Free assessment!',
    description: 'Preserving history through modern innovation. Breathing new life into old structures requires a delicate touch. We specialize in updating historical or aging buildings to modern standards of safety and comfort while meticulously preserving the character and stories that make them unique.',
    features: [
      {
        title: 'Structural Assessments',
        description: 'Evaluating the health of existing foundations and frames.'
      },
      {
        title: 'Adaptive Reuse',
        description: 'Converting old warehouses or heritage sites into modern offices or homes.'
      },
      {
        title: 'Historical Preservation',
        description: 'Using specialized techniques to restore original architectural details.'
      },
      {
        title: 'Energy Retrofitting',
        description: 'Upgrading older buildings with modern insulation and HVAC systems.'
      }
    ]
  },
  'renovation': {
    title: 'Renovation & Restoration',
    icon: 'home_repair_service',
    metaTitle: 'Historical Building Restoration | Home Remodeling Experts',
    metaDescription: 'Historical building restoration experts you can trust. Adaptive reuse for old industrial structures. Energy-efficient upgrades while preserving character. Free assessment!',
    description: 'Preserving history through modern innovation. Breathing new life into old structures requires a delicate touch. We specialize in updating historical or aging buildings to modern standards of safety and comfort while meticulously preserving the character and stories that make them unique.',
    features: [
      {
        title: 'Structural Assessments',
        description: 'Evaluating the health of existing foundations and frames.'
      },
      {
        title: 'Adaptive Reuse',
        description: 'Converting old warehouses or heritage sites into modern offices or homes.'
      },
      {
        title: 'Historical Preservation',
        description: 'Using specialized techniques to restore original architectural details.'
      },
      {
        title: 'Energy Retrofitting',
        description: 'Upgrading older buildings with modern insulation and HVAC systems.'
      }
    ]
  },
  '3d-visualization': {
    title: '3D Visualization',
    icon: 'view_in_ar',
    metaTitle: 'Architectural 3D Rendering | VR Walkthroughs & Visualization',
    metaDescription: 'Photorealistic 3D rendering for real estate. Immersive VR walkthroughs for architects & developers. See your project before construction. Request a demo today!',
    description: 'Experience your project before the first stone is laid. We remove the guesswork from the design process. Using cutting-edge rendering technology, we provide hyper-realistic visuals and immersive VR walkthroughs. This allows you to walk through your future space, test materials, and make confident decisions early on.',
    features: [
      {
        title: 'Photorealistic Renderings',
        description: 'High-fidelity images that show exactly how light and materials interact.'
      },
      {
        title: 'VR Walkthroughs',
        description: 'Immersive 360-degree virtual tours of the proposed design.'
      },
      {
        title: 'Animation & Flythroughs',
        description: 'Cinematic video tours that bring the project to life for stakeholders.'
      },
      {
        title: 'Shadow & Lighting Analysis',
        description: 'Simulating real-world sun patterns for better energy planning.'
      }
    ]
  },
  'consulting': {
    title: 'Consulting Services',
    icon: 'support_agent',
    metaTitle: 'Architectural Consulting | Feasibility & Compliance Experts',
    metaDescription: 'Expert architectural consulting for feasibility studies, building codes & sustainability certification. Make informed decisions at every project stage. Get expert advice!',
    description: 'Expert guidance on all aspects of architectural projects, from feasibility studies to regulatory compliance. We help you make informed decisions at every stage of your project journey.',
    features: [
      {
        title: 'Project Feasibility',
        description: 'Comprehensive analysis of project viability and potential challenges.'
      },
      {
        title: 'Code Consultation',
        description: 'Building code and zoning regulation guidance.'
      },
      {
        title: 'Sustainability Certification',
        description: 'Green building certification and sustainability planning.'
      },
      {
        title: 'Cost Estimation',
        description: 'Detailed budget planning and cost analysis.'
      }
    ]
  }
};

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? serviceData[serviceId] : null;

  // Update document title and meta description for SEO
  useEffect(() => {
    if (service) {
      document.title = `${service.metaTitle} | CreateX Architects`;
      
      // Update meta description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', service.metaDescription);
    }
    
    return () => {
      // Reset to default on unmount
      document.title = 'CreateX Architects | Sculpting the Skyline';
    };
  }, [service]);

  if (!service) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="material-icons text-6xl text-gray-400 mb-4">error_outline</span>
          <h1 className="text-2xl font-display text-gray-900 dark:text-white mb-4">Service Not Found</h1>
          <Link to="/services" className="text-primary hover:underline">← Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-6 lg:px-8 bg-surface-light dark:bg-background-dark border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <Link to="/services" className="inline-flex items-center text-primary text-sm uppercase tracking-widest mb-8 hover:underline">
            <span className="material-icons text-sm mr-2">arrow_back</span>
            Back to Services
          </Link>
          <div className="flex items-start gap-8">
            <div className="hidden md:flex w-24 h-24 items-center justify-center rounded-full border border-primary/20 bg-primary/5 text-primary">
              <span className="material-symbols-outlined text-5xl">{service.icon}</span>
            </div>
            <div className="flex-1">
              <h1 className="font-display text-4xl md:text-6xl text-background-dark dark:text-white mb-6">
                {service.title}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 font-serif leading-relaxed max-w-3xl">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 lg:px-8 bg-white dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl text-background-dark dark:text-white mb-12">
            What We <span className="text-primary italic">Offer</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.features.map((feature, index) => (
              <div key={index} className="p-8 bg-gray-50 dark:bg-background-dark rounded-xl border border-gray-100 dark:border-white/5 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <span className="material-icons text-primary text-2xl">check_circle</span>
                  <h3 className="font-display text-xl text-background-dark dark:text-white">{feature.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed pl-10">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8 bg-primary/5 dark:bg-surface-dark border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-background-dark dark:text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-10">
            Let's discuss how our {service.title.toLowerCase()} services can bring your vision to life.
          </p>
          <Link 
            to="/contact" 
            className="inline-block px-12 py-4 bg-primary text-background-dark font-bold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
