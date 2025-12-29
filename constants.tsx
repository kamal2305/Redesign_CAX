
import { Project, Service, TeamMember } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Obsidian House',
    category: 'Residential',
    location: 'Chennai, India',
    year: 2024,
    description: 'A brutalist masterpiece set against the rugged coastline. This striking residence embraces raw concrete and floor-to-ceiling glass, creating a dialogue between strength and transparency.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQT9_8-eJ4t41tpCRoLdb3aVgsVRpTB2e1lCF7A4_OvpHqyJL9cUicCPEjFbRhSmuQlvWYOWfBTqvQGt6qD6L1kZyo375DWjZhX-xaLVZCvWPii2sYz1dyeIzb50NyyG9pl2Or11AjKz0VcWLNRdEUQ74_8SSTWxyYcgM2TNbIREckGQmhtltH6KGz2_sb2n4nPood4uQNzkCBVHuBD8bUAhm615778xv7ACVkmoAZTES0elYlnRtR-rZeU_2z8EeM-_U2tJMKTxp4',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQT9_8-eJ4t41tpCRoLdb3aVgsVRpTB2e1lCF7A4_OvpHqyJL9cUicCPEjFbRhSmuQlvWYOWfBTqvQGt6qD6L1kZyo375DWjZhX-xaLVZCvWPii2sYz1dyeIzb50NyyG9pl2Or11AjKz0VcWLNRdEUQ74_8SSTWxyYcgM2TNbIREckGQmhtltH6KGz2_sb2n4nPood4uQNzkCBVHuBD8bUAhm615778xv7ACVkmoAZTES0elYlnRtR-rZeU_2z8EeM-_U2tJMKTxp4',
      'https://picsum.photos/seed/obsidian2/1200/800',
      'https://picsum.photos/seed/obsidian3/1200/800'
    ],
    client: 'Private Client',
    budget: '₹2.5 Cr',
    area: '4,500 sq ft',
    featured: true,
  },
  {
    id: '2',
    title: 'Vertex Tower',
    category: 'Commercial',
    location: 'Mumbai, India',
    year: 2024,
    description: 'Redefining the city skyline with sustainable vertical ecosystems. A 45-story commercial tower featuring integrated green spaces, smart building systems, and LEED Platinum certification.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSzuCCCt9LAvpKFaDzHzgugkezFNNKQem5zNLw-GfFUnYmHROHfuwiL2frPqVI6O-zbmx9KhyRVInE54LZsmhF9bzEML2FhLsJGBksn-aYZOcdw5N_3YnXdl3XgzUOF2g8IRc8vNrmhys36bArllxiLdvfHPWv1n-DaozXdPjDP9snvZXczx5mvUKonUrTCJcvUSIRBOH8dSburDXQWLkU5ahT7jW_l8Oj8djAstrOCoinLxbrcYTgFGOrjfwh3wk0USLLIzlnrv9R',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBSzuCCCt9LAvpKFaDzHzgugkezFNNKQem5zNLw-GfFUnYmHROHfuwiL2frPqVI6O-zbmx9KhyRVInE54LZsmhF9bzEML2FhLsJGBksn-aYZOcdw5N_3YnXdl3XgzUOF2g8IRc8vNrmhys36bArllxiLdvfHPWv1n-DaozXdPjDP9snvZXczx5mvUKonUrTCJcvUSIRBOH8dSburDXQWLkU5ahT7jW_l8Oj8djAstrOCoinLxbrcYTgFGOrjfwh3wk0USLLIzlnrv9R',
      'https://picsum.photos/seed/vertex2/1200/800',
      'https://picsum.photos/seed/vertex3/1200/800',
      'https://picsum.photos/seed/vertex4/1200/800'
    ],
    client: 'Vertex Enterprises Ltd',
    budget: '₹450 Cr',
    area: '5,00,000 sq ft',
    featured: true,
  },
  {
    id: '3',
    title: 'Loft 92',
    category: 'Interior',
    location: 'Bangalore, India',
    year: 2024,
    description: 'Industrial heritage meets contemporary minimalism. A converted warehouse space transformed into a stunning modern loft with exposed brick, steel beams, and curated design elements.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvyxmFwVMenOC_JY31WzGLIAxSjM3QMx_Nkr6rDX9vYeAp_fXcvcTzR9IpR2SQgOatQAd3-q7wuAcveC1nYdmms__3h29uzavUCG4CstwxEgheMmCkMX-hgzPg5G8lWeKY0B8ifq87TtHiAIv84sIB8kPVipDDjtdPVzbZ0QIuR7fIlm_5RDH84Me3b6jGpieeaIIWo3C9iPgOnXqjbp5A8lNogsAPvCdHSzBb87aJNDlB46YM3BgjXn4QXkn9NAx96AfIr3xqIGlt',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvyxmFwVMenOC_JY31WzGLIAxSjM3QMx_Nkr6rDX9vYeAp_fXcvcTzR9IpR2SQgOatQAd3-q7wuAcveC1nYdmms__3h29uzavUCG4CstwxEgheMmCkMX-hgzPg5G8lWeKY0B8ifq87TtHiAIv84sIB8kPVipDDjtdPVzbZ0QIuR7fIlm_5RDH84Me3b6jGpieeaIIWo3C9iPgOnXqjbp5A8lNogsAPvCdHSzBb87aJNDlB46YM3BgjXn4QXkn9NAx96AfIr3xqIGlt',
      'https://picsum.photos/seed/loft2/1200/800',
      'https://picsum.photos/seed/loft3/1200/800'
    ],
    client: 'Tech Startup Co',
    budget: '₹85 Lakhs',
    area: '3,200 sq ft',
  },
  {
    id: '4',
    title: 'The Bridge Project',
    category: 'Urban',
    location: 'Hyderabad, India',
    year: 2023,
    description: 'Connecting communities through innovative infrastructure. A pedestrian bridge and public plaza that serves as both transportation link and vibrant community gathering space.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlsFYC1pdxi1IX1Jn1I-b1HPzqtCSiPh-vkLuhSI5_GB21bhhBXEtbVfPisp2ULOWkXVyIaNjIaYLfuNzG5SogxUyxwbZSyCku-buupfwunVH1CLyyqbb8y5Jvcatl2LCwhKLjjX7f1Jc5-F4IQG1yryK-3FJeijlJqz6bG8w459rBerCOJaoNdeYBiXw70QU9tCphlD66bUnnD5qpydjgcptVztnyo73nmLgKqAYnTZb4BrrDTBPDrw-wbw346F3lt9m8IVQFarda',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDlsFYC1pdxi1IX1Jn1I-b1HPzqtCSiPh-vkLuhSI5_GB21bhhBXEtbVfPisp2ULOWkXVyIaNjIaYLfuNzG5SogxUyxwbZSyCku-buupfwunVH1CLyyqbb8y5Jvcatl2LCwhKLjjX7f1Jc5-F4IQG1yryK-3FJeijlJqz6bG8w459rBerCOJaoNdeYBiXw70QU9tCphlD66bUnnD5qpydjgcptVztnyo73nmLgKqAYnTZb4BrrDTBPDrw-wbw346F3lt9m8IVQFarda',
      'https://picsum.photos/seed/bridge2/1200/800'
    ],
    client: 'GHMC',
    budget: '₹25 Cr',
    area: '12,000 sq m',
    featured: true,
  },
  {
    id: '5',
    title: 'Spa Sanctuary',
    category: 'Interior',
    location: 'Goa, India',
    year: 2024,
    description: 'A private retreat designed for utter relaxation. This wellness spa combines natural materials, flowing water features, and biophilic design principles.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb-yqEW3NKl5bN6Cdhz4HOXtLhg4bVQEiUHm3yY-STEASg_idLQrHc0fPJv69aoSD60UUiEgIMmBmOGgMML4JpvdABycQumEpKRH-5G6h-Q1UYHu5JiQ2YlHiXQZUvOfQQJuovfD2UV14gyqY3HMFm1hiVB8OS48IA1uovYsh575PGpPgvU49EE_24KT-yDlG7LQdYHxlJdL5SfUKYyGFNzRWtArOw2mNAkOQmYbzcxFdZQvvfIabfW5Bq6RG_QmTgKmUcmXMFocB5',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCb-yqEW3NKl5bN6Cdhz4HOXtLhg4bVQEiUHm3yY-STEASg_idLQrHc0fPJv69aoSD60UUiEgIMmBmOGgMML4JpvdABycQumEpKRH-5G6h-Q1UYHu5JiQ2YlHiXQZUvOfQQJuovfD2UV14gyqY3HMFm1hiVB8OS48IA1uovYsh575PGpPgvU49EE_24KT-yDlG7LQdYHxlJdL5SfUKYyGFNzRWtArOw2mNAkOQmYbzcxFdZQvvfIabfW5Bq6RG_QmTgKmUcmXMFocB5',
      'https://picsum.photos/seed/spa2/1200/800',
      'https://picsum.photos/seed/spa3/1200/800'
    ],
    client: 'Wellness Retreat Pvt Ltd',
    budget: '₹1.2 Cr',
    area: '8,000 sq ft',
  },
  {
    id: '6',
    title: 'Innovate Hub',
    category: 'Commercial',
    location: 'Pune, India',
    year: 2023,
    description: 'Where transparency and collaboration are built into the walls themselves. A modern co-working space featuring modular workstations, meeting pods, and indoor gardens.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARIBn89zTQUH1BrsmtMtLqeui9d6cfdQJviYHbwK-RmVgOFO30s3CL06Ztl8aJvGCXeMh-mAPNRYeoGRAgRkH63wTc5AwltdqNsK4wmyhpKoc_aXLmPS2OpziGAw_jg8M04FVAW95JAfw9sMJfYps3lvKdS8vjscDKjaNM5DclFiJgZRfXHYke3pzCRtS45KP7u0_33AnajzHwBIH6QrjfSqH1UDuDePgNT6z0zz9Uti_BaW8vaEH237VeIbFctV0XtXw5Wufw0bxl',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARIBn89zTQUH1BrsmtMtLqeui9d6cfdQJviYHbwK-RmVgOFO30s3CL06Ztl8aJvGCXeMh-mAPNRYeoGRAgRkH63wTc5AwltdqNsK4wmyhpKoc_aXLmPS2OpziGAw_jg8M04FVAW95JAfw9sMJfYps3lvKdS8vjscDKjaNM5DclFiJgZRfXHYke3pzCRtS45KP7u0_33AnajzHwBIH6QrjfSqH1UDuDePgNT6z0zz9Uti_BaW8vaEH237VeIbFctV0XtXw5Wufw0bxl',
      'https://picsum.photos/seed/innovate2/1200/800',
      'https://picsum.photos/seed/innovate3/1200/800'
    ],
    client: 'InnoSpace Technologies',
    budget: '₹3.8 Cr',
    area: '25,000 sq ft',
  },
  {
    id: '7',
    title: 'Villa Serene',
    category: 'Residential',
    location: 'Coorg, India',
    year: 2023,
    description: 'A hillside retreat that embraces panoramic mountain views. This luxury villa features cantilevered terraces, infinity pools, and seamless indoor-outdoor living spaces.',
    imageUrl: 'https://picsum.photos/seed/villa1/1200/800',
    images: [
      'https://picsum.photos/seed/villa1/1200/800',
      'https://picsum.photos/seed/villa2/1200/800',
      'https://picsum.photos/seed/villa3/1200/800'
    ],
    client: 'Private Client',
    budget: '₹4.2 Cr',
    area: '6,800 sq ft',
    featured: true,
  },
  {
    id: '8',
    title: 'Metro Plaza',
    category: 'Urban',
    location: 'Delhi, India',
    year: 2024,
    description: 'A vibrant urban renewal project transforming an underutilized transit hub into a mixed-use destination with retail, dining, and public gathering spaces.',
    imageUrl: 'https://picsum.photos/seed/metro1/1200/800',
    images: [
      'https://picsum.photos/seed/metro1/1200/800',
      'https://picsum.photos/seed/metro2/1200/800'
    ],
    client: 'Delhi Metro Rail Corporation',
    budget: '₹120 Cr',
    area: '2,50,000 sq ft',
  },
  {
    id: '9',
    title: 'Artisan Workshop',
    category: 'Commercial',
    location: 'Jaipur, India',
    year: 2023,
    description: 'A heritage building restoration combining traditional Rajasthani craftsmanship with modern workspace requirements for local artisan collectives.',
    imageUrl: 'https://picsum.photos/seed/artisan1/1200/800',
    images: [
      'https://picsum.photos/seed/artisan1/1200/800',
      'https://picsum.photos/seed/artisan2/1200/800'
    ],
    client: 'Rajasthan Artisan Collective',
    budget: '₹2.1 Cr',
    area: '12,000 sq ft',
  },
  {
    id: '10',
    title: 'Coastal Residence',
    category: 'Residential',
    location: 'Pondicherry, India',
    year: 2024,
    description: 'A French colonial-inspired beachfront home with modern amenities. Features shaded verandas, courtyard gardens, and hurricane-resistant construction.',
    imageUrl: 'https://picsum.photos/seed/coastal1/1200/800',
    images: [
      'https://picsum.photos/seed/coastal1/1200/800',
      'https://picsum.photos/seed/coastal2/1200/800',
      'https://picsum.photos/seed/coastal3/1200/800'
    ],
    client: 'Private Client',
    budget: '₹3.5 Cr',
    area: '5,200 sq ft',
  },
  {
    id: '11',
    title: 'Executive Office Suite',
    category: 'Interior',
    location: 'Chennai, India',
    year: 2024,
    description: 'A premium C-suite office interior featuring bespoke furniture, acoustic ceiling treatments, and integrated smart building controls.',
    imageUrl: 'https://picsum.photos/seed/executive1/1200/800',
    images: [
      'https://picsum.photos/seed/executive1/1200/800',
      'https://picsum.photos/seed/executive2/1200/800'
    ],
    client: 'Fortune 500 Company',
    budget: '₹95 Lakhs',
    area: '2,800 sq ft',
  },
  {
    id: '12',
    title: 'Green Campus',
    category: 'Urban',
    location: 'Kochi, India',
    year: 2023,
    description: 'An eco-educational campus designed for net-zero energy operation. Features rainwater harvesting, solar integration, and outdoor learning environments.',
    imageUrl: 'https://picsum.photos/seed/campus1/1200/800',
    images: [
      'https://picsum.photos/seed/campus1/1200/800',
      'https://picsum.photos/seed/campus2/1200/800',
      'https://picsum.photos/seed/campus3/1200/800'
    ],
    client: 'Green Education Foundation',
    budget: '₹45 Cr',
    area: '1,50,000 sq ft',
    featured: true,
  }
];

export const SERVICES: Service[] = [
  { 
    id: 's1', 
    title: 'Architectural Design', 
    description: 'Comprehensive design services ranging from residential homes to large-scale commercial complexes. We transform visions into functional, iconic structures.',
    icon: 'architecture',
    tagline: 'Transforming visions into functional, iconic structures.',
    features: ['Concept Development', 'Feasibility Studies', 'Sustainable Integration', 'BIM Modeling']
  },
  { 
    id: 's2', 
    title: 'Construction Management', 
    description: 'Overseeing the entire construction process to ensure projects are delivered on time and within budget. We act as your advocate throughout the build.',
    icon: 'foundation',
    tagline: 'Delivering excellence through rigorous oversight.',
    features: ['Project Scheduling', 'Budget Oversight', 'Quality Control', 'Vendor Coordination']
  },
  { 
    id: 's3', 
    title: 'Interior Design', 
    description: 'Creating cohesive interior environments that reflect the exterior architecture and enhance the user experience through thoughtful spatial planning.',
    icon: 'chair',
    tagline: 'Curating spaces that harmonize with architecture.',
    features: ['Spatial Planning', 'Material Selection', 'Custom Millwork', 'Lighting Design']
  },
  { 
    id: 's4', 
    title: 'Urban Planning', 
    description: 'Developing sustainable strategies for community growth, integrating landscape, transportation, and public infrastructure for resilient communities.',
    icon: 'landscape',
    tagline: 'Designing for community and connectivity.',
    features: ['Master Planning', 'Infrastructure Design', 'Public Space Design', 'Regulatory Compliance']
  },
  { 
    id: 's5', 
    title: 'Renovation & Restoration', 
    description: 'Breathing new life into existing structures while preserving their historical integrity and upgrading to modern standards.',
    icon: 'handyman',
    tagline: 'Preserving history through modern innovation.',
    features: ['Structural Assessments', 'Adaptive Reuse', 'Historical Preservation', 'Energy Retrofitting']
  },
  { 
    id: 's6', 
    title: '3D Visualization', 
    description: 'Cutting-edge rendering and VR walkthroughs that allow clients to experience their space before construction begins.',
    icon: 'model_training',
    tagline: 'Experience your project before construction.',
    features: ['Photorealistic Renderings', 'Animation & Flythroughs', 'VR Walkthroughs', 'Shadow Analysis']
  },
];

export const TEAM: TeamMember[] = [
  { 
    id: 't1', 
    name: 'Alexander Sterling', 
    role: 'Principal Architect',
    bio: 'With over 15 years of experience in sustainable architecture, Alexander leads our design philosophy with a focus on innovation and environmental responsibility.',
    imageUrl: 'https://picsum.photos/seed/alex/400/600',
    specializations: ['Sustainable Design', 'Commercial Architecture', 'Urban Development'],
    email: 'alex@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/alexandersterling',
    experience: '15+ years',
    education: 'M.Arch, Harvard GSD'
  },
  { 
    id: 't2', 
    name: 'Elena Vance', 
    role: 'Design Director',
    bio: 'Elena brings artistic vision and technical precision to every project, specializing in contemporary residential design and boutique hospitality spaces.',
    imageUrl: 'https://picsum.photos/seed/elena/400/600',
    specializations: ['Residential Design', 'Hospitality', 'Interior Architecture'],
    email: 'elena@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/elenavance',
    experience: '12 years',
    education: 'M.Arch, MIT'
  },
  { 
    id: 't3', 
    name: 'Marcus Chen', 
    role: 'Lead Structural Engineer',
    bio: 'Marcus ensures every design is structurally sound and buildable, with expertise in complex geometries and seismic-resistant construction.',
    imageUrl: 'https://picsum.photos/seed/marcus/400/600',
    specializations: ['Structural Engineering', 'Seismic Design', 'High-Rise Construction'],
    email: 'marcus@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/marcuschen',
    experience: '10 years',
    education: 'MS Structural Engineering, IIT Delhi'
  },
  { 
    id: 't4', 
    name: 'Sarah Al-Fayed', 
    role: 'Sustainability Consultant',
    bio: 'Sarah champions green building practices, helping clients achieve LEED and GRIHA certifications while reducing environmental impact.',
    imageUrl: 'https://picsum.photos/seed/sarah/400/600',
    specializations: ['LEED Certification', 'Net-Zero Design', 'Renewable Energy Integration'],
    email: 'sarah@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/sarahalfayed',
    experience: '8 years',
    education: 'MS Environmental Design, UC Berkeley'
  },
  { 
    id: 't5', 
    name: 'Rajesh Kumar', 
    role: 'Project Manager',
    bio: 'Rajesh orchestrates project delivery with precision, ensuring timelines and budgets are met without compromising quality.',
    imageUrl: 'https://picsum.photos/seed/rajesh/400/600',
    specializations: ['Project Coordination', 'Cost Management', 'Client Relations'],
    email: 'rajesh@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/rajeshkumar',
    experience: '14 years',
    education: 'MBA, IIM Ahmedabad'
  },
  { 
    id: 't6', 
    name: 'Priya Sharma', 
    role: 'Interior Designer',
    bio: 'Priya transforms spaces with her eye for detail and mastery of materials, creating environments that inspire and delight.',
    imageUrl: 'https://picsum.photos/seed/priya/400/600',
    specializations: ['Luxury Interiors', 'Material Sourcing', 'Custom Furniture Design'],
    email: 'priya@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/priyasharma',
    experience: '7 years',
    education: 'BFA Interior Design, NID'
  },
  { 
    id: 't7', 
    name: 'David Martinez', 
    role: '3D Visualization Artist',
    bio: 'David brings designs to life through photorealistic renderings and immersive VR experiences that help clients visualize their future spaces.',
    imageUrl: 'https://picsum.photos/seed/david/400/600',
    specializations: ['Photorealistic Rendering', 'VR/AR Experiences', 'Architectural Animation'],
    email: 'david@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/davidmartinez',
    experience: '6 years',
    education: 'MFA Digital Arts, SVA'
  },
  { 
    id: 't8', 
    name: 'Ananya Reddy', 
    role: 'Urban Planner',
    bio: 'Ananya shapes communities through thoughtful master planning, balancing development needs with environmental and social considerations.',
    imageUrl: 'https://picsum.photos/seed/ananya/400/600',
    specializations: ['Master Planning', 'Transit-Oriented Development', 'Community Engagement'],
    email: 'ananya@createxarchitects.com',
    linkedin: 'https://linkedin.com/in/ananyareddy',
    experience: '9 years',
    education: 'MUP, Columbia GSAPP'
  },
];
