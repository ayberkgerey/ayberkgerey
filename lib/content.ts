import { about, certifications, experience, profile, skills } from "@/data/profile";
import {
  aboutTr,
  certificationsTr,
  experienceTr,
  profileTr,
  skillsTr,
} from "@/data/profile-tr";
import { projects } from "@/data/projects";
import { applyProjectCopy, projectCopyByLocale } from "@/data/projects-tr";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/types/content";

const MAX_FEATURED = 3;

export function getProfile(locale: Locale) {
  return locale === "tr" ? profileTr : profile;
}

export function getAbout(locale: Locale) {
  return locale === "tr" ? aboutTr : about;
}

export function getExperience(locale: Locale) {
  return locale === "tr" ? experienceTr : experience;
}

export function getSkills(locale: Locale) {
  return locale === "tr" ? skillsTr : skills;
}

export function getCertifications(locale: Locale) {
  return locale === "tr" ? certificationsTr : certifications;
}

export function getProjects(locale: Locale = "en"): Project[] {
  if (locale !== "tr") return projects;
  const copy = projectCopyByLocale.tr;
  return projects.map((project) => applyProjectCopy(project, copy[project.slug]));
}

export function getFeaturedProjects(locale: Locale = "en"): Project[] {
  return getProjects(locale)
    .filter((project) => project.featured)
    .slice(0, MAX_FEATURED);
}

export function getProject(slug: string, locale: Locale = "en"): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}
