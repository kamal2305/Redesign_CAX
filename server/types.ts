export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Interior' | 'Urban';
  location?: string;
  year?: number;
  description: string;
  images?: string[];
  imageUrl: string;
  client?: string;
  budget?: string;
  area?: string;
  featured?: boolean;
  createdAt?: Date;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  imageUrl: string;
  specializations?: string[];
  email?: string;
  linkedin?: string;
  twitter?: string;
  experience?: string;
  education?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  tagline?: string;
  features?: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatSession {
  sessionId: string;
  messages: ChatMessage[];
  metadata: {
    userAgent: string;
    startTime: Date;
    lastActive: Date;
  };
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  service?: string;
  projectType?: string;
  budget?: string;
  inquiryType: 'General Inquiry' | 'Project Consultation' | 'Career Opportunity';
  message: string;
}
