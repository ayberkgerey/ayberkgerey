import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProjects } from "@/lib/content";
import { isLocale, ui } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return { title: "Projects" };
  const copy = ui[raw];
  return { title: copy.projects, description: copy.projectsMetaDescription };
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const copy = ui[locale];
  const projects = getProjects(locale);

  return (
    <>
      <PageHeader
        eyebrow={`${copy.projectsEyebrow} · ${String(projects.length).padStart(2, "0")}`}
        title={
          <>
            {copy.projectsTitle} <em className="font-normal italic text-gold">{copy.projectsTitleRest}</em>
          </>
        }
      >
        <p className="text-lg leading-8 text-silver">{copy.projectsDescription}</p>
      </PageHeader>

      <Container className="pt-20">
        <ul className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.slug} className="reveal">
              <ProjectCard project={project} index={index} headingLevel="h2" locale={locale} />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
