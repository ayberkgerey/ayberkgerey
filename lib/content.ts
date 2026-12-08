import { about, certifications, experience, profile, skills } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Project } from "@/types/content";

const MAX_FEATURED = 3;
const PINNED_FIRST = "cloud-janissary";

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
  const pinned = projects.filter((project) => project.slug === PINNED_FIRST);
  const rest = projects.filter((project) => project.slug !== PINNED_FIRST);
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
