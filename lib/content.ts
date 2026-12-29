import { about, certifications, experience, profile, skills } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Project } from "@/types/content";

const MAX_FEATURED = 3;
const PINNED_SLUGS = ["cloud-janissary", "lala-cloud"] as const;

export function getProfile() {
  return profile;
}

export function getAbout() {
  return about;
}

export function getExperience() {
  return experience;
}

export function getSkills() {
  return skills;
}

export function getCertifications() {
  return certifications;
}

export function getProjects(): Project[] {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const pinned = PINNED_SLUGS.map((slug) => bySlug.get(slug)).filter((project): project is Project => Boolean(project));
  const pinnedSet = new Set<string>(PINNED_SLUGS);
  const rest = projects.filter((project) => !pinnedSet.has(project.slug));
  return [...pinned, ...rest];
}

export function getFeaturedProjects(): Project[] {
  return getProjects()
    .filter((project) => project.featured)
    .slice(0, MAX_FEATURED);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}
