import Link from "next/link";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { SiteNav } from "@/components/layout/SiteNav";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Monogram } from "@/components/ui/Monogram";
import { getProfile } from "@/lib/content";
import { localizeHref, navItems, ui, type Locale } from "@/lib/i18n";

function ContactLink({ locale, className = "" }: { locale: Locale; className?: string }) {
  const profile = getProfile(locale);
  return (
    <a
      href={`mailto:${profile.email}`}
      className={`inline-flex items-center border border-line-strong px-4 py-2 text-[0.75rem] uppercase tracking-[0.14em] text-ivory transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-obsidian ${className}`}
    >
      {ui[locale].contact}
    </a>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const copy = ui[locale];
  const items = navItems[locale].map((item) => ({
    ...item,
    href: localizeHref(item.href, locale),
  }));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-50 border-b border-hairline bg-obsidian/75 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[78rem] items-center justify-between gap-6 px-6 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href={localizeHref("/", locale)} className="group flex items-center gap-3 justify-self-start">
          <Monogram />
          <span className="font-serif text-xl font-medium tracking-[0.01em] text-ivory transition-colors duration-300 group-hover:text-gold">
            {profile.name}
          </span>
        </Link>

        <SiteNav
          items={items}
          openMenuLabel={copy.openMenu}
          closeMenuLabel={copy.closeMenu}
          navAria={copy.navAria}
          mobileExtras={
            <div className="flex items-center justify-between gap-4 border-t border-line pt-6">
              <LanguageSwitcher locale={locale} ui={copy} />
              <div className="flex items-center gap-4">
                <SocialLinks locale={locale} />
                <ContactLink locale={locale} />
              </div>
            </div>
          }
        />

        <div className="hidden items-center gap-5 justify-self-end md:flex">
          <LanguageSwitcher locale={locale} ui={copy} />
          <SocialLinks locale={locale} />
          <span aria-hidden="true" className="h-5 w-px bg-line-strong" />
          <ContactLink locale={locale} />
        </div>
      </div>
    </header>
  );
}
