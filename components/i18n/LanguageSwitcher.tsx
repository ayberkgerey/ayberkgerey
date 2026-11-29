"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchLocaleHref, type Locale, type UiCopy } from "@/lib/i18n";

export function LanguageSwitcher({ locale, ui }: { locale: Locale; ui: UiCopy }) {
  const pathname = usePathname() || "/";

  const itemClass = (active: boolean) =>
    `px-1.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
      active ? "text-gold" : "text-silver hover:text-ivory"
    }`;

  return (
    <nav aria-label={ui.language} className="flex items-center gap-0.5">
      <Link
        href={switchLocaleHref(pathname, "en")}
        hrefLang="en"
        lang="en"
        aria-label={ui.english}
        aria-current={locale === "en" ? "true" : undefined}
        className={itemClass(locale === "en")}
      >
        EN
      </Link>
      <span aria-hidden="true" className="px-0.5 font-mono text-[0.625rem] text-line-strong">
        /
      </span>
      <Link
        href={switchLocaleHref(pathname, "tr")}
        hrefLang="tr"
        lang="tr"
        aria-label={ui.turkish}
        aria-current={locale === "tr" ? "true" : undefined}
        className={itemClass(locale === "tr")}
      >
        TR
      </Link>
    </nav>
  );
}
