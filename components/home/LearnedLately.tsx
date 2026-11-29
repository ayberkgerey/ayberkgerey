import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Tag } from "@/components/ui/Tag";
import { getProfile } from "@/lib/content";
import { ui } from "@/lib/i18n";

export function LearnedLately() {
  const profile = getProfile();
  const copy = ui;

  return (
    <section aria-labelledby="learned-title" className="relative isolate overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0c0f_0%,#111214_50%,#0b0c0f_100%)]" />
        <div className="absolute left-1/2 top-0 h-[28rem] w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(214_219_226_/_0.14),transparent_72%)]" />
        <div className="section-shine absolute inset-0" />
      </div>

      <Container>
        <div className="reveal max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-[#d6dbe2]">
            <span aria-hidden="true" className="h-px w-8 bg-[#d6dbe2]/80" />
            {copy.learnedLately}
          </p>
          <h2
            id="learned-title"
            className="mt-5 font-serif text-4xl font-medium leading-[1.05] tracking-[-0.01em] text-ivory sm:text-5xl lg:text-[3.5rem]"
          >
            {copy.learnedLatelyTitle}{" "}
            <em className="font-normal italic text-[#e8edf3]">{copy.learnedLatelyTitleRest}</em>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-silver">{copy.learnedLatelyDescription}</p>
        </div>

        <ul aria-label={copy.learnedLately} className="learned-highlights mt-10 flex flex-wrap gap-2.5">
          {profile.learningHighlights.map((skill) => (
            <li key={skill}>
              <Tag variant="shine">{skill}</Tag>
            </li>
          ))}
        </ul>

        <ol className="learned-grid mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {profile.recentLearnings.map((item, index) => (
            <li key={item.skill} className="reveal" style={{ animationDelay: `${index * 80}ms` }}>
              <article className="learn-card flex h-full flex-col p-6 sm:p-7">
                <p className="relative z-10 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-[#c5ccd6]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="relative z-10 mt-4">
                  <Tag variant="shine">{item.skill}</Tag>
                </h3>
                <p className="relative z-10 mt-5 flex-1 text-[0.9375rem] leading-7 text-ivory">{item.text}</p>
                <p className="relative z-10 mt-6 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-silver">
                  {copy.learnedFrom}{" "}
                  <Link
                    href={`/projects/${item.projectSlug}`}
                    className="link-underline text-[#e8edf3] hover:text-ivory"
                  >
                    {item.projectLabel}
                  </Link>
                </p>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
