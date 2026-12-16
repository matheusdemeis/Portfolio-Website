export interface ProjectBrand {
  name: string;
  tone: string;
  accent: string;
}

export interface ProjectBlog {
  title: string;
  description: string;
  url: string;
  image?: string;
}

export interface ProjectVisual {
  title: string;
  description: string;
}

export interface ProjectCaseStudySection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  embed?: {
    src: string;
    title: string;
    caption?: string;
    linkUrl?: string;
    linkLabel?: string;
  };
  images?: {
    src: string;
    alt: string;
    caption?: string;
    linkUrl?: string;
    linkLabel?: string;
  }[];
  featureVisuals?: {
    title: string;
    description: string;
    image: string;
    alt: string;
  }[];
}

export interface ProjectCaseStudy {
  sections: ProjectCaseStudySection[];
  demoCaption?: string;
  demoCallouts?: string[];
}

export interface Project {
  id: number;
  slug: string;
  demoUrl?: string;
  liveUrl?: string;
  logo: string;
  images?: string[];
  title: string;
  description: string;
  tags: string[];
  link: string;
  blog?: ProjectBlog;
  brand: ProjectBrand;
  timeline: string;
  role: string;
  team?: string;
  year: string;
  stack?: string[];
  rationale: string[];
  caseStudy?: ProjectCaseStudy;
  visuals?: ProjectVisual[];
}

export interface ExperienceItem {
  id: string;
  year: string;
  role: string;
  title: string;
  timeline: string;
  impacts: string[];
  tech: string[];
}

export interface StudyDecision { title: string; problem: string; decision: string; value: string }

/** Semantic snapshot of the original rendered copy, with presentation removed. */
export interface ContentNode {
  tag: string;
  text?: string;
  attributes: Partial<Record<string, string>>;
  children: ContentNode[];
}

export interface LegacyDocument {
  sourceCommit: string;
  sourceRoute: string;
  document: ContentNode;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  introduction: string;
  summary: string;
  aboutHeading: string;
  about: string[];
  contactIntroduction: string;
  email: string | null;
  resume: { kind: 'external-link'; url: string; localFile: string | null };
}
