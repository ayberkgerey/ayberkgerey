import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { getProfile } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";

const linkClass =
  "inline-flex size-9 items-center justify-center text-silver transition-colors duration-300 hover:text-gold";

export function SocialLinks({ locale, className = "" }: { locale: Locale; className?: string }) {
  const profile = getProfile(locale);
  const copy = ui[locale];

  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      <li>
        <a href={profile.phone.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <WhatsAppIcon />
          <span className="sr-only">
            {copy.whatsapp} {profile.phone.display} {copy.opensInNewTab}
          </span>
        </a>
      </li>
      <li>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <GitHubIcon />
          <span className="sr-only">GitHub {copy.opensInNewTab}</span>
        </a>
      </li>
      <li>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <LinkedInIcon />
          <span className="sr-only">LinkedIn {copy.opensInNewTab}</span>
        </a>
      </li>
    </ul>
  );
}
