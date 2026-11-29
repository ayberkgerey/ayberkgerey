"use client";

import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { localizeHref, ui } from "@/lib/i18n";

export default function LocaleNotFound() {
  const pathname = usePathname() || "/";
  const locale = pathname === "/tr" || pathname.startsWith("/tr/") ? "tr" : "en";
  const copy = ui[locale];

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-blueprint absolute inset-0 opacity-50" />
        <div className="bg-vignette absolute inset-0" />
      </div>
      <Container className="py-32 sm:py-40">
        <Eyebrow>{copy.notFoundEyebrow}</Eyebrow>
        <h1 className="mt-8 font-serif text-6xl font-medium leading-none text-ivory sm:text-8xl">
          {copy.notFoundTitle} <em className="font-normal italic text-gold">{copy.notFoundTitleRest}</em>
        </h1>
        <p className="mt-8 max-w-md text-lg leading-8 text-silver">{copy.notFoundBody}</p>
        <div className="mt-12 flex flex-wrap gap-4">
          <ButtonLink href={localizeHref("/", locale)}>
            {copy.backToHome} <ButtonArrow />
          </ButtonLink>
          <ButtonLink href={localizeHref("/projects", locale)} variant="secondary">
            {copy.browseProjects}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
