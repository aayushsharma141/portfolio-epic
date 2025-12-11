/**
 * Core TypeScript interfaces for Aayush Sharma Portfolio
 */

// Legacy types for backward compatibility
export type ProjectCategory = 'portraits' | 'landscapes' | 'editorial' | 'architecture' | 'documentary';
export type AspectRatio = 'portrait' | 'landscape' | 'square';

export interface ProjectImage {
  id: string;
  src: string;
  alt: string;
  aspectRatio: AspectRatio;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  coverImage: string;
  images: ProjectImage[];
  description: string;
  client?: string;
  camera?: string;
  location?: string;
  slug: string;
}

export interface PhotographerInfo {
  name: string;
  tagline: string;
  heroIntroduction: string;
  biography: string;
  approach: string;
  awards: string[];
  clients: string[];
  education: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  socialLinks: {
    instagram?: string;
    linkedin?: string;
    behance?: string;
  };
  portraitImage: string;
}

// New portfolio types
export interface PersonalInfo {
  name: string;
  tagline: string;
  roles: string[];
  heroIntroduction: string;
  biography: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  socialLinks: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    github?: string;
    youtube?: string;
  };
  portraitImage: string;
}

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  link?: string;
}

export interface SocialMediaProject {
  id: string;
  brandName: string;
  industry: string;
  coverImage: string;
  description: string;
  results: {
    metric: string;
    value: string;
  }[];
  platforms: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface WebsiteProject {
  id: string;
  title: string;
  clientName: string;
  coverImage: string;
  description: string;
  features: string[];
  technologies: string[];
  liveUrl?: string;
  outcome: string;
}

export interface Template {
  id: string;
  title: string;
  category: 'canva' | 'web' | 'social' | 'presentation';
  coverImage: string;
  description: string;
  downloadUrl?: string;
  previewUrl?: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Tool {
  name: string;
  icon?: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: Date;
}
