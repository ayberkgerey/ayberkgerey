import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Monogram } from "@/components/ui/Monogram";
import { getProfile } from "@/lib/content";
import { localizeHref, navItems, ui, type Locale } from "@/lib/i18n";

const linkClass = "link-underline inline-flex items-center gap-3 pb-0.5 text-sm text-silver hover:text-ivory";

export function SiteFooter({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const copy = ui[locale];
  const items = navItems[locale];

  return (
    <footer className="relative mt-32 bg-charcoal">
      <div aria-hidden="true" className="gold-rule" />
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-4">
              <Monogram className="size-11" />
              <p className="font-serif text-3xl text-ivory">{profile.name}</p>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-silver">{profile.role}</p>
          </div>

          <nav aria-label={copy.footerAria}>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-gold">{copy.index}</p>
            <ul className="mt-5 space-y-3">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={localizeHref(item.href, locale)} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-gold">{copy.contact}</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={profile.phone.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <WhatsAppIcon /> {profile.phone.display}
                  <span className="sr-only">
                    {copy.whatsapp} {copy.opensInNewTab}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className={linkClass}>
                  <MailIcon /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <LinkedInIcon /> LinkedIn
                  <span className="sr-only">{copy.opensInNewTab}</span>
                </a>
              </li>
              <li>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <GitHubIcon /> GitHub
                  <span className="sr-only">{copy.opensInNewTab}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-hairline pt-6 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-silver sm:flex-row sm:items-center sm:justify-between">
          <span>{profile.name}</span>
          <span>{profile.label}</span>
        </div>
      </Container>
    </footer>
  );
}
