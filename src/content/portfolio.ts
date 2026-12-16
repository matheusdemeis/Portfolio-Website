import profileData from './profile.json';
import documents from './legacyDocuments.json';
import { experience } from './experience';
import { projects } from './projects';
import { socialLinks } from './socialLinks';
import { featuredProjects } from './featuredProjects';
import type { LegacyDocument, Profile } from './types';

export const profile = {
  ...profileData,
  resume: { ...profileData.resume, kind: 'external-link' },
} satisfies Profile;

/** Original rendered narratives include qualifications absent from older project summaries. */
export const legacyDocuments = documents satisfies Record<string, LegacyDocument>;

export const portfolio = {
  profile,
  professionalExperience: experience.filter(item => item.id === 'vero ventures'),
  education: experience.filter(item => item.id === 'bcit-full-stack-web-development'),
  projects,
  socialLinks,
  // A vocabulary extracted from existing technology/stack fields, not proficiency claims.
  technicalSkills: [...new Set([
    ...experience.flatMap(item => item.tech),
    ...projects.flatMap(item => item.stack ?? []),
    ...featuredProjects.flatMap(item => item.technologies),
  ])],
};
