export type Language = 'id' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  titleEn: string;
  subtitleEn: string;
  category: 'cloud' | 'devops' | 'banking' | 'fullstack' | 'ml' | 'assessment' | 'training';
  categoryLabel: { id: string; en: string };
  period: string;
  clientOrOrg: string;
  overview: { id: string; en: string };
  problemStatement: { id: string; en: string };
  solution: { id: string; en: string };
  architectureDetails: {
    components: string[];
    highlights: { id: string; en: string }[];
  };
  metrics: {
    label: { id: string; en: string };
    value: string;
    description: { id: string; en: string };
  }[];
  techStack: string[];
  featured?: boolean;
  role: { id: string; en: string };
  projectValue?: string;
  responsibilityValue?: string;
  evidenceNumber?: string;
  difficulty?: string;
  scale?: string;
}

export interface Experience {
  id: string;
  role: string;
  roleEn: string;
  company: string;
  location: string;
  period: string;
  periodEn: string;
  duration: string;
  durationEn: string;
  isCurrent?: boolean;
  summary: { id: string; en: string };
  achievements: { id: string; en: string }[];
  technologies: string[];
}

export interface Certification {
  id: string;
  name: string;
  officialTitle: string;
  issuer: string;
  level: 'Expert' | 'Professional' | 'Associate' | 'Fundamentals';
  category: 'microsoft' | 'google' | 'aws' | 'cncf' | 'alibaba' | 'accenture';
  period: string;
  durationHours: string;
  location: string;
  learningTopics: string[];
  evidence: 'ADA' | 'TIDAK ADA';
  evidenceNumber?: string;
  badgeColor: string;
  code: string;
  verifyUrl?: string;
}

export interface Publication {
  id: string;
  title: string;
  type: string;
  typeEn: string;
  description: { id: string; en: string };
  topics: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  notes?: string;
}

export interface HonorAward {
  id: string;
  title: string;
  event: string;
  year?: string;
  rank: string;
}

export interface SkillItem {
  name: string;
  level: number; // 1 - 100
  experienceYears: string;
  description: { id: string; en: string };
  tags?: string[];
}

export interface SkillGroup {
  id?: string;
  category: { id: string; en: string };
  iconName: string;
  summary?: { id: string; en: string };
  skills: SkillItem[];
}
