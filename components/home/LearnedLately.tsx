import { ProjectsTrack } from "@/components/home/ProjectsTrack";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { getFeaturedProjects } from "@/lib/content";
import { ui } from "@/lib/i18n";

export function LearnedLately() {
  const featured = getFeaturedProjects();
  const copy = ui;

  return (
    <section aria-labelledby="learned-title" className="relative isolate overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0c0f_0%,#111214_50%,#0b0c0f_100%)]" />
        <div className="absolute left-1/2 top-0 h-[22rem] w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(214_219_226_/_0.12),transparent_72%)]" />
        <div className="section-shine absolute inset-0" />
      </div>

      <Container>
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-[#d6dbe2]">
              <span aria-hidden="true" className="h-px w-8 bg-[#d6dbe2]/80" />
              {copy.learnedLately}
            </p>
            <h2
              id="learned-title"
              className="mt-5 font-serif text-4xl font-medium leading-[1.05] tracking-[-0.01em] text-ivory sm:text-5xl"
            >
              {copy.learnedLatelyTitle}{" "}
              <em className="font-normal italic text-[#e8edf3]">{copy.learnedLatelyTitleRest}</em>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-silver">{copy.learnedLatelyDescription}</p>
          </div>
          <ButtonLink href="/projects" variant="text">
            {copy.allProjects} <ButtonArrow />
          </ButtonLink>
        </div>

        <ProjectsTrack previousLabel={copy.previousLearning} nextLabel={copy.nextLearning} listLabel={copy.learnedLately}>
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} variant="feature" />
          ))}
        </ProjectsTrack>
      </Container>
    </section>
  );
}
