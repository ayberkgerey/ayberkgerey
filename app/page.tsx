import { CurrentFocus } from "@/components/home/CurrentFocus";
import { Hero } from "@/components/home/Hero";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { LearnedLately } from "@/components/home/LearnedLately";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <Hero />
      <CurrentFocus />
      <LearnedLately />

      {featured.length > 0 ? (
        <section aria-labelledby="projects-title" className="relative py-28 sm:py-36">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,rgb(197_163_106_/_0.05),transparent_70%)]" />
          <Container>
            <SectionHeading
              id="projects-title"
              eyebrow={ui.featuredProjects}
              title={
                <>
                  {ui.selectedWork} <em className="font-normal italic text-gold">{ui.selectedWorkRest}</em>
                </>
              }
              description={ui.featuredDescription}
              action={
                <ButtonLink href="/projects" variant="text">
                  {ui.allProjects} <ButtonArrow />
                </ButtonLink>
              }
            />
            <ul className="space-y-8">
              {featured.map((project, index) => (
                <li key={project.slug} className="reveal">
                  <ProjectCard project={project} index={index} variant="feature" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <JourneyPreview />
    </>
  );
}
