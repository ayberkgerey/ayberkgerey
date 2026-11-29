import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProjects } from "@/lib/content";
import { ui } from "@/lib/i18n";

export const metadata: Metadata = {
  title: ui.projects,
  description: ui.projectsMetaDescription,
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <>
      <PageHeader
        eyebrow={`${ui.projectsEyebrow} · ${String(projects.length).padStart(2, "0")}`}
        title={
          <>
            {ui.projectsTitle} <em className="font-normal italic text-gold">{ui.projectsTitleRest}</em>
          </>
        }
      >
        <p className="text-lg leading-8 text-silver">{ui.projectsDescription}</p>
      </PageHeader>

      <Container className="pt-20">
        <ul className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.slug} className="reveal">
              <ProjectCard project={project} index={index} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
