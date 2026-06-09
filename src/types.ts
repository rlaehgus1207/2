/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
  highlights: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  school: string;
  major: string;
  period: string;
  status: string; // 졸업, 재학 등
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: { name: string; level: number }[]; // level: 1-5
}

export interface Contact {
  email: string;
  phone: string;
  github: string;
  blog: string;
  linkedin: string;
}

export interface Profile {
  name: string;
  englishName: string;
  title: string;
  subTitle: string;
  avatarUrl: string;
  aboutMe: string;
  motto: string;
  experience: Experience[];
  skills: SkillGroup[];
  projects: Project[];
  education: Education[];
  contact: Contact;
}

export type ThemeType = 'bold-typography' | 'modern-slate' | 'swiss-minimal' | 'forest-warm' | 'indigo-cyber';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  bgClass: string;
  cardClass: string;
  textPrimaryClass: string;
  textSecondaryClass: string;
  tabActiveClass: string;
  accentColor: string;
  tagClass: string;
}
