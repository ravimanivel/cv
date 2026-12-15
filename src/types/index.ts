export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export interface TechnologyCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  contribution: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  secondaryUrl?: {
    label: string;
    href: string;
  };
  deploymentNote?: string;
}

export interface EditorialHighlight {
  index: string;
  title: string;
  description: string;
}
