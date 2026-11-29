import { CurrentFocus } from "@/components/home/CurrentFocus";
import { Hero } from "@/components/home/Hero";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/content";
import { isLocale, localizeHref, ui } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const featured = getFeaturedProjects(locale);
  const copy = ui[locale];

  return (
    <>
      <Hero locale={locale} />
      <CurrentFocus locale={locale} />

      {featured.length > 0 ? (
        <section aria-labelledby="projects-title" className="relative py-28 sm:py-36">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,rgb(197_163_106_/_0.05),transparent_70%)]" />
          <Container>
            <SectionHeading
              id="projects-title"
              eyebrow={copy.featuredProjects}
              title={
                <>
                  {copy.selectedWork} <em className="font-normal italic text-gold">{copy.selectedWorkRest}</em>
                </>
              }
              description={copy.featuredDescription}
              action={
                <ButtonLink href={localizeHref("/projects", locale)} variant="text">
                  {copy.allProjects} <ButtonArrow />
                </ButtonLink>
              }
            />
            <ul className="space-y-8">
              {featured.map((project, index) => (
                <li key={project.slug} className="reveal">
                  <ProjectCard project={project} index={index} variant="feature" locale={locale} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <JourneyPreview locale={locale} />
    </>
  );
}
