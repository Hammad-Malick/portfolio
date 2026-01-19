export interface Hero {
  name: string;
  title: string;
  summary: string;
  cvUrl?: string;
  imageUrl?: string;
}

export interface About {
  content: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  databases: string[];
  tools: string[];
  architecture: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  startDate: string | Date;
  endDate: string | Date | null;
  achievements: string[];
  order: number;
}

export interface ProjectItem {
  name: string;
  description: string;
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  order: number;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  startDate: string | Date;
  endDate: string | Date;
  order: number;
}

export interface Contact {
  email: string;
  linkedin?: string;
  phone?: string;
  github?: string;
  socialLinks?: { type: string; url: string; label: string }[];
}

export interface Portfolio {
  _id?: string;
  hero: Hero;
  about: About;
  skills: Skills;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  contact: Contact;
  updatedAt?: Date;
}
