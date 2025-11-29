import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  id: string;
  title: string;
  category: 'Web' | 'Mobile' | 'Branding' | 'AI';
  image: string;
  description: string;
  client?: string;
  year?: string;
  tags?: string[];
  challenge?: string;
  solution?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface AiConsultationResponse {
  brief: string;
  technologies: string[];
  estimatedTime: string;
}