export interface Experience {
  company: string;
  role: string;
  period: string;
  image: string;
  bullets: string[];
  tags: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  gpa?: string;
  courses?: string[];
}

export interface Project {
  title: string;
  brand: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  award: string;
  pdf?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AISkill {
  name: string;
  description: string;
}
