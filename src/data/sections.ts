import { Briefcase, FolderKanban, GraduationCap, Heart, Mail, User, type LucideIcon } from 'lucide-react';

export type SectionId = 'about' | 'projects' | 'experience' | 'education' | 'life' | 'contact';

export type Section = {
  id: SectionId;
  label: string;
  title: string; // shown as the tab title
  icon: LucideIcon;
};

export const SECTIONS: Section[] = [
  { id: 'about', label: 'Home', title: 'Home / About', icon: User },
  { id: 'projects', label: 'Projects', title: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Experience', title: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', title: 'Education', icon: GraduationCap },
  { id: 'life', label: 'Off-Duty', title: 'Off-Duty', icon: Heart },
  { id: 'contact', label: 'Contact', title: 'Contact', icon: Mail },
];

export const DEFAULT_SECTION: SectionId = 'about';

export function isSectionId(value: string): value is SectionId {
  return SECTIONS.some((s) => s.id === value);
}
