import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { DocumentLang } from "@/components/i18n/DocumentLang";
import { getProfile } from "@/lib/content";
import { isLocale, locales, ui, type Locale } from "@/lib/i18n";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw;
  const profile = getProfile(locale);
  const copy = ui[locale];
  const languages = {
    en: "/",
    tr: "/tr",
  };

  return {
    title: {
      default: `${profile.name} · ${copy.metadataTitle}`,
      template: `%s · ${profile.name}`,
    },
    description: profile.intro,
    authors: [{ name: profile.name, url: profile.links.github }],
    alternates: { languages },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const copy = ui[locale];

  return (
    <>
      <DocumentLang locale={locale} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-obsidian"
      >
        {copy.skipToContent}
      </a>
      <SiteHeader locale={locale} />
      <ViewTransition default="page">
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
      </ViewTransition>
      <SiteFooter locale={locale} />
    </>
  );
}
