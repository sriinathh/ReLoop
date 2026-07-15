// @reloop/website — Website-specific TypeScript types
// TODO: Extend from @reloop/types when package is built

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    bio?: string;
  };
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  coverImage?: string;
  isFeatured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
  industry?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  type: 'general' | 'partner' | 'company' | 'support' | 'press';
}

export interface HeroStat {
  label: string;
  value: string;
  description?: string;
  icon?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}
