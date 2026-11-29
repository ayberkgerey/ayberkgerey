import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { getProject, getProjects } from "@/lib/content";
import { isLocale, locales, ui } from "@/lib/i18n";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) => getProjects().map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const project = getProject(slug, locale);
  if (!project) return { title: ui[locale].projectNotFound };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { slug, locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const project = getProject(slug, raw);
  if (!project) notFound();

  return <ProjectDetail project={project} locale={raw} />;
}
