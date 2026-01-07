// CreateX Architects - Company Configuration
// Centralized configuration for company information

export const COMPANY_INFO = {
  name: 'CreateX Architects',
  tagline: 'Sculpting the Skyline',
  description: 'Elite architectural firm specializing in residential, commercial, interior design, and urban planning.',
  
  location: {
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
    address: 'MGR University Rd, VGP Amudha Nagar',
    locality: 'Maduravoyal',
    postalCode: '600095',
    fullAddress: 'MGR University Rd, VGP Amudha Nagar, Maduravoyal, Chennai, Tamil Nadu 600095, India'
  },
  
  contact: {
    email: 'createXarcHitects@gmail.com',
    phones: ['+91 7358362016', '+91 9344585784', '+91 9444334439'],
    primaryPhone: '+91 7358362016'
  },
  
  social: {
    instagram: 'https://instagram.com/createxarchitects',
    linkedin: 'https://linkedin.com/company/createx-architects',
    twitter: 'https://twitter.com/createxarchitects',
    facebook: 'https://facebook.com/createxarchitects'
  },
  
  businessHours: {
    weekdays: '9:00 AM - 6:00 PM',
    saturday: '10:00 AM - 4:00 PM',
    sunday: 'Closed'
  },
  
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243.5!2d80.1789869!3d13.0683211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52610078797a0d%3A0x4ce34559253ac7e4!2sCreateX%20architects!5e0!3m2!1sen!2sin!4v1703412345678!5m2!1sen!2sin'
} as const;

export const SERVICES = [
  'Architectural Design',
  'Construction Management',
  'Interior Design',
  'Urban Planning',
  'Renovation & Restoration',
  '3D Visualization'
] as const;

export const INQUIRY_TYPES = [
  'General Inquiry',
  'Project Consultation',
  'Career Opportunity'
] as const;
