import Image from "next/image";
import Link from "next/link";
import type { ContentBlock, Project } from "@/types/content";
import { TagList } from "@/components/ui/Tag";
import { ExternalIcon, GitHubIcon } from "@/components/ui/Icons";
import { ui } from "@/lib/i18n";

type ProjectCardProps = {
  project: Project;
  index: number;
  variant?: "feature" | "grid";
  headingLevel?: "h2" | "h3";
};

function firstCodeBlock(project: Project) {
  for (const blocks of Object.values(project.sections)) {
    const code = blocks?.find((block): block is Extract<ContentBlock, { type: "code" }> => block.type === "code");
    if (code) return code;
  }
  return undefined;
}

function Thumbnail({ project, sizes }: { project: Project; sizes: string }) {
  const image = project.diagram ?? project.coverImage;
  if (image) {
    return (
      <Image
        src={image.src}
        alt=""
        fill
        sizes={sizes}
        className="object-contain p-4 transition-transform duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03] sm:p-6"
      />
    );
  }

  const code = firstCodeBlock(project);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_30%_20%,#202124,#111214_70%)]">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0" />
      {code ? (
        <pre
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden p-8 font-mono text-[0.75rem] leading-6 text-silver transition-transform duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-[1.03]"
        >
          {code.code}
        </pre>
      ) : null}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,#111214_100%)]" />
      {code?.caption ? (
        <p aria-hidden="true" className="absolute bottom-5 left-8 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-gold">
          {code.caption.split(":")[0]}
        </p>
      ) : null}
    </div>
  );
}

function CardArrow() {
  return (
    <span
      aria-hidden="true"
      className="flex size-11 items-center justify-center border border-line-strong text-gold transition-all duration-500 ease-[var(--ease-luxe)] group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" className="size-4 -rotate-45">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export function ProjectCard({
  project,
  index,
  variant = "grid",
  headingLevel: Heading = "h3",
}: ProjectCardProps) {
  const copy = ui;
  const href = `/projects/${project.slug}`;
  const number = String(index + 1).padStart(2, "0");
  const isFeature = variant === "feature";

  return (
    <article
      className={`group relative grid overflow-hidden border border-line bg-card transition-[border-color,box-shadow] duration-700 ease-[var(--ease-luxe)] hover:border-line-strong hover:shadow-[0_30px_80px_-40px_rgb(197_163_106_/_0.35)] ${
        isFeature
          ? "md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
          : "h-full grid-rows-[auto_1fr]"
      }`}
    >
      <div
        className={`relative overflow-hidden border-line bg-charcoal ${
          isFeature
            ? "aspect-[16/10] border-b md:aspect-auto md:min-h-[22rem] md:border-b-0 md:border-r"
            : "aspect-[16/10] border-b"
        }`}
      >
        <Thumbnail
          project={project}
          sizes={isFeature ? "(min-width: 768px) 42rem, 100vw" : "(min-width: 768px) 38rem, 100vw"}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(8_9_11_/_0)_60%,rgb(8_9_11_/_0.5))]" />
      </div>

      <div className={`flex flex-col ${isFeature ? "p-8 sm:p-10 lg:p-12" : "p-8"}`}>
        <div className="flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.2em]">
          <span className="text-gold">{project.kind}</span>
          <span className="text-silver">{number}</span>
        </div>

        <Heading
          className={`mt-6 font-serif font-medium leading-[1.1] tracking-[-0.01em] text-ivory transition-colors duration-500 group-hover:text-[#f3eee5] ${
            isFeature ? "text-3xl sm:text-4xl" : "text-[1.75rem]"
          }`}
        >
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:-outline-offset-4 focus-visible:after:outline-gold"
          >
            {project.title}
          </Link>
        </Heading>

        <p className="mt-5 text-[0.9375rem] leading-7 text-silver">{project.summary}</p>

        <div className="mt-7">
          <TagList
            tags={project.tags}
            label={`${copy.technologiesUsedIn} ${project.title}`}
            limit={isFeature ? 6 : 4}
            variant="shine"
          />
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-10">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-silver transition-colors duration-300 hover:text-gold"
            >
              <ExternalIcon className="size-3.5" />
              {copy.liveSite}
              <span className="sr-only">
                {copy.liveSiteFor} {project.title} {copy.opensInNewTab}
              </span>
            </a>
          ) : project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-silver transition-colors duration-300 hover:text-gold"
            >
              <GitHubIcon className="size-3.5" />
              {copy.repository}
              <span className="sr-only">
                {copy.repositoryFor} {project.title} {copy.opensInNewTab}
              </span>
            </a>
          ) : (
            <span />
          )}
          <CardArrow />
        </div>
      </div>
    </article>
  );
}
