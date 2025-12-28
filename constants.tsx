
import { Project, Service, TeamMember } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Obsidian House',
    category: 'Residential',
    description: 'A brutalist masterpiece set against the rugged coastline.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQT9_8-eJ4t41tpCRoLdb3aVgsVRpTB2e1lCF7A4_OvpHqyJL9cUicCPEjFbRhSmuQlvWYOWfBTqvQGt6qD6L1kZyo375DWjZhX-xaLVZCvWPii2sYz1dyeIzb50NyyG9pl2Or11AjKz0VcWLNRdEUQ74_8SSTWxyYcgM2TNbIREckGQmhtltH6KGz2_sb2n4nPood4uQNzkCBVHuBD8bUAhm615778xv7ACVkmoAZTES0elYlnRtR-rZeU_2z8EeM-_U2tJMKTxp4',
  },
  {
    id: '2',
    title: 'Vertex Tower',
    category: 'Commercial',
    description: 'Redefining the city skyline with sustainable vertical ecosystems.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSzuCCCt9LAvpKFaDzHzgugkezFNNKQem5zNLw-GfFUnYmHROHfuwiL2frPqVI6O-zbmx9KhyRVInE54LZsmhF9bzEML2FhLsJGBksn-aYZOcdw5N_3YnXdl3XgzUOF2g8IRc8vNrmhys36bArllxiLdvfHPWv1n-DaozXdPjDP9snvZXczx5mvUKonUrTCJcvUSIRBOH8dSburDXQWLkU5ahT7jW_l8Oj8djAstrOCoinLxbrcYTgFGOrjfwh3wk0USLLIzlnrv9R',
    featured: true,
  },
  {
    id: '3',
    title: 'Loft 92',
    category: 'Interior',
    description: 'Industrial heritage meets contemporary minimalism.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvyxmFwVMenOC_JY31WzGLIAxSjM3QMx_Nkr6rDX9vYeAp_fXcvcTzR9IpR2SQgOatQAd3-q7wuAcveC1nYdmms__3h29uzavUCG4CstwxEgheMmCkMX-hgzPg5G8lWeKY0B8ifq87TtHiAIv84sIB8kPVipDDjtdPVzbZ0QIuR7fIlm_5RDH84Me3b6jGpieeaIIWo3C9iPgOnXqjbp5A8lNogsAPvCdHSzBb87aJNDlB46YM3BgjXn4QXkn9NAx96AfIr3xqIGlt',
  },
  {
    id: '4',
    title: 'The Bridge Project',
    category: 'Urban',
    description: 'Connecting communities through innovative infrastructure.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlsFYC1pdxi1IX1Jn1I-b1HPzqtCSiPh-vkLuhSI5_GB21bhhBXEtbVfPisp2ULOWkXVyIaNjIaYLfuNzG5SogxUyxwbZSyCku-buupfwunVH1CLyyqbb8y5Jvcatl2LCwhKLjjX7f1Jc5-F4IQG1yryK-3FJeijlJqz6bG8w459rBerCOJaoNdeYBiXw70QU9tCphlD66bUnnD5qpydjgcptVztnyo73nmLgKqAYnTZb4BrrDTBPDrw-wbw346F3lt9m8IVQFarda',
  },
  {
    id: '5',
    title: 'Spa Sanctuary',
    category: 'Interior',
    description: 'A private retreat designed for utter relaxation.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb-yqEW3NKl5bN6Cdhz4HOXtLhg4bVQEiUHm3yY-STEASg_idLQrHc0fPJv69aoSD60UUiEgIMmBmOGgMML4JpvdABycQumEpKRH-5G6h-Q1UYHu5JiQ2YlHiXQZUvOfQQJuovfD2UV14gyqY3HMFm1hiVB8OS48IA1uovYsh575PGpPgvU49EE_24KT-yDlG7LQdYHxlJdL5SfUKYyGFNzRWtArOw2mNAkOQmYbzcxFdZQvvfIabfW5Bq6RG_QmTgKmUcmXMFocB5',
  },
  {
    id: '6',
    title: 'Innovate Hub',
    category: 'Commercial',
    description: 'Where transparency and collaboration are built into the walls themselves.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARIBn89zTQUH1BrsmtMtLqeui9d6cfdQJviYHbwK-RmVgOFO30s3CL06Ztl8aJvGCXeMh-mAPNRYeoGRAgRkH63wTc5AwltdqNsK4wmyhpKoc_aXLmPS2OpziGAw_jg8M04FVAW95JAfw9sMJfYps3lvKdS8vjscDKjaNM5DclFiJgZRfXHYke3pzCRtS45KP7u0_33AnajzHwBIH6QrjfSqH1UDuDePgNT6z0zz9Uti_BaW8vaEH237VeIbFctV0XtXw5Wufw0bxl',
  }
];

export const SERVICES: Service[] = [
  { id: 's1', title: 'Architectural Design', description: 'Comprehensive design services ranging from residential homes to large-scale commercial complexes.', icon: 'architecture' },
  { id: 's2', title: 'Construction Management', description: 'Overseeing the entire construction process to ensure projects are delivered on time and within budget.', icon: 'foundation' },
  { id: 's3', title: 'Interior Design', description: 'Creating cohesive interior environments that reflect the exterior architecture and enhance the user experience.', icon: 'chair' },
  { id: 's4', title: 'Urban Planning', description: 'Developing sustainable strategies for community growth, integrating landscape and infrastructure.', icon: 'landscape' },
  { id: 's5', title: 'Renovation & Restoration', description: 'Breathing new life into existing structures while preserving their historical integrity.', icon: 'handyman' },
  { id: 's6', title: '3D Visualization', description: 'Cutting-edge rendering and VR walkthroughs that allow clients to experience their space before construction.', icon: 'model_training' },
];

export const TEAM: TeamMember[] = [
  { id: 't1', name: 'Alexander Sterling', role: 'Principal Architect', imageUrl: 'https://picsum.photos/seed/alex/400/600' },
  { id: 't2', name: 'Elena Vance', role: 'Design Director', imageUrl: 'https://picsum.photos/seed/elena/400/600' },
  { id: 't3', name: 'Marcus Chen', role: 'Lead Structural Engineer', imageUrl: 'https://picsum.photos/seed/marcus/400/600' },
  { id: 't4', name: 'Sarah Al-Fayed', role: 'Sustainability Consultant', imageUrl: 'https://picsum.photos/seed/sarah/400/600' },
];
