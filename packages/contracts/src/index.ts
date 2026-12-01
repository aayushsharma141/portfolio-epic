export type ContentStatus = 'draft' | 'published';
export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';

export interface SiteProfile {
  id: 1;
  display_name: string;
  headline: string;
  biography: string;
  location: string;
  public_email: string;
  public_phone: string;
  portrait_url: string;
  availability: string;
  published: boolean;
  updated_at: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  role: string;
  cover_image_url: string;
  technologies: string[];
  live_url: string;
  source_url: string;
  featured: boolean;
  published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface SkillRecord {
  id: string;
  category_id: string;
  name: string;
  description: string;
  proficiency: number | null;
  display_order: number;
  published: boolean;
}

export interface ExperienceRecord {
  id: string;
  title: string;
  organization: string;
  location: string;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  description: string;
  achievements: string[];
  display_order: number;
  published: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  project_type: string;
  message: string;
  status: MessageStatus;
  created_at: string;
}
