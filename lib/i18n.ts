export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "tr";
}

export function unlocalizePathname(pathname: string) {
  if (pathname === "/tr") return "/";
  if (pathname.startsWith("/tr/")) return pathname.slice(3);
  return pathname;
}

export function localizeHref(href: string, locale: Locale) {
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) {
    return href;
  }
  const path = href.startsWith("/") ? href : `/${href}`;
  if (locale === "en") return path;
  if (path === "/") return "/tr";
  return `/tr${path}`;
}

export function switchLocaleHref(pathname: string, nextLocale: Locale) {
  return localizeHref(unlocalizePathname(pathname), nextLocale);
}

export type UiCopy = {
  skipToContent: string;
  language: string;
  english: string;
  turkish: string;
  contact: string;
  index: string;
  navAria: string;
  footerAria: string;
  openMenu: string;
  closeMenu: string;
  opensInNewTab: string;
  metadataTitle: string;
  exploreProjects: string;
  myJourney: string;
  currentFocus: string;
  featuredProjects: string;
  selectedWork: string;
  selectedWorkRest: string;
  featuredDescription: string;
  allProjects: string;
  professionalJourney: string;
  readFullStory: string;
  portraitPlaceholder: string;
  portraitCaption: string;
  aboutEyebrow: string;
  aboutIntroTitle: string;
  aboutBackgroundTitle: string;
  aboutTransitionTitle: string;
  aboutFocusTitle: string;
  aboutExperienceTitle: string;
  aboutSkillsTitle: string;
  aboutCertificationsTitle: string;
  aboutContactTitle: string;
  aboutDescription: string;
  focusAreasLabel: string;
  skillsUsedAt: string;
  noCertifications: string;
  email: string;
  whatsapp: string;
  network: string;
  code: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsTitleRest: string;
  projectsDescription: string;
  projectsMetaDescription: string;
  repository: string;
  repositoryFor: string;
  technologiesUsedIn: string;
  projectNotFound: string;
  overview: string;
  problem: string;
  architecture: string;
  implementation: string;
  decisions: string;
  testing: string;
  security: string;
  lessons: string;
  future: string;
  diagram: string;
  screenshots: string;
  stack: string;
  githubRepository: string;
  relatedVideo: string;
  watchOnYouTube: string;
  fullSize: string;
  openDiagram: string;
  openScreenshot: string;
  breadcrumb: string;
  projects: string;
  type: string;
  primaryStack: string;
  documentation: string;
  sections: string;
  repositoryMeta: string;
  viewOnGitHub: string;
  notPublished: string;
  contents: string;
  technologies: string;
  backToProjects: string;
  notFoundEyebrow: string;
  notFoundTitle: string;
  notFoundTitleRest: string;
  notFoundBody: string;
  backToHome: string;
  browseProjects: string;
};

export const ui: Record<Locale, UiCopy> = {
  en: {
    skipToContent: "Skip to content",
    language: "Language",
    english: "English",
    turkish: "Turkish",
    contact: "Contact",
    index: "Index",
    navAria: "Main",
    footerAria: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    opensInNewTab: "(opens in a new tab)",
    metadataTitle: "Software to Cloud Architecture",
    exploreProjects: "Explore Projects",
    myJourney: "My Journey",
    currentFocus: "Current technical focus",
    featuredProjects: "Featured projects",
    selectedWork: "Selected",
    selectedWorkRest: "work.",
    featuredDescription:
      "Hands-on builds, documented with their architecture, failure tests, and the decisions behind them.",
    allProjects: "All projects",
    professionalJourney: "Professional journey",
    readFullStory: "Read the full story",
    portraitPlaceholder: "Portrait placeholder",
    portraitCaption: "Software → Cloud",
    aboutEyebrow: "About",
    aboutIntroTitle: "Introduction",
    aboutBackgroundTitle: "Software Engineering Background",
    aboutTransitionTitle: "Transition Toward Cloud Architecture",
    aboutFocusTitle: "Current Technical Focus",
    aboutExperienceTitle: "Professional Experience",
    aboutSkillsTitle: "Skills",
    aboutCertificationsTitle: "Certifications",
    aboutContactTitle: "Contact",
    aboutDescription:
      "Ayberk Gerey's background in mobile and web software engineering, the move toward cloud architecture, experience, and skills.",
    focusAreasLabel: "Current focus areas",
    skillsUsedAt: "Skills used at",
    noCertifications: "No certifications listed yet.",
    email: "Email",
    whatsapp: "WhatsApp",
    network: "Network",
    code: "Code",
    projectsEyebrow: "Projects",
    projectsTitle: "Engineering,",
    projectsTitleRest: "documented.",
    projectsDescription:
      "Each project is written up as engineering documentation: what it needed to achieve, how it is built, how it was tested, and what I would change next.",
    projectsMetaDescription:
      "Cloud and infrastructure projects by Ayberk Gerey, documented with architecture diagrams, technical decisions, and testing notes.",
    repository: "Repository",
    repositoryFor: "for",
    technologiesUsedIn: "Technologies used in",
    projectNotFound: "Project not found",
    overview: "Overview",
    problem: "Problem and Objectives",
    architecture: "Architecture",
    implementation: "Implementation",
    decisions: "Key Technical Decisions",
    testing: "Testing and Validation",
    security: "Security Considerations",
    lessons: "Challenges and Lessons Learned",
    future: "Future Improvements",
    diagram: "Architecture Diagram",
    screenshots: "Screenshots",
    stack: "Technology Stack",
    githubRepository: "GitHub Repository",
    relatedVideo: "Related YouTube Video",
    watchOnYouTube: "Watch on YouTube",
    fullSize: "Full size",
    openDiagram: "Open the full-size diagram in a new tab",
    openScreenshot: "Open the full-size screenshot in a new tab",
    breadcrumb: "Breadcrumb",
    projects: "Projects",
    type: "Type",
    primaryStack: "Primary stack",
    documentation: "Documentation",
    sections: "sections",
    repositoryMeta: "Repository",
    viewOnGitHub: "View on GitHub",
    notPublished: "Not published",
    contents: "Contents",
    technologies: "Technologies",
    backToProjects: "Back to all projects",
    notFoundEyebrow: "Error 404",
    notFoundTitle: "Page",
    notFoundTitleRest: "not found.",
    notFoundBody: "This page does not exist or has moved.",
    backToHome: "Back to home",
    browseProjects: "Browse projects",
  },
  tr: {
    skipToContent: "İçeriğe geç",
    language: "Dil",
    english: "İngilizce",
    turkish: "Türkçe",
    contact: "İletişim",
    index: "Dizin",
    navAria: "Ana menü",
    footerAria: "Alt bilgi",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    opensInNewTab: "(yeni sekmede açılır)",
    metadataTitle: "Yazılımdan bulut mimarisine",
    exploreProjects: "Projelere bak",
    myJourney: "Yolculuğum",
    currentFocus: "Güncel teknik odak",
    featuredProjects: "Öne çıkan projeler",
    selectedWork: "Seçilmiş",
    selectedWorkRest: "işler.",
    featuredDescription:
      "Mimari, hata testleri ve kararlarıyla belgelenmiş, elde yapılmış işler.",
    allProjects: "Tüm projeler",
    professionalJourney: "Profesyonel yolculuk",
    readFullStory: "Tüm hikâyeyi oku",
    portraitPlaceholder: "Portre yer tutucu",
    portraitCaption: "Yazılım → Bulut",
    aboutEyebrow: "Hakkında",
    aboutIntroTitle: "Giriş",
    aboutBackgroundTitle: "Yazılım mühendisliği geçmişi",
    aboutTransitionTitle: "Bulut mimarisine geçiş",
    aboutFocusTitle: "Güncel teknik odak",
    aboutExperienceTitle: "Profesyonel deneyim",
    aboutSkillsTitle: "Yetenekler",
    aboutCertificationsTitle: "Sertifikalar",
    aboutContactTitle: "İletişim",
    aboutDescription:
      "Ayberk Gerey’nin mobil ve web yazılım mühendisliği geçmişi, bulut mimarisine geçişi, deneyimi ve yetenekleri.",
    focusAreasLabel: "Güncel odak alanları",
    skillsUsedAt: "Kullanılan yetenekler",
    noCertifications: "Henüz listelenmiş sertifika yok.",
    email: "E-posta",
    whatsapp: "WhatsApp",
    network: "Ağ",
    code: "Kod",
    projectsEyebrow: "Projeler",
    projectsTitle: "Mühendislik,",
    projectsTitleRest: "belgelenmiş.",
    projectsDescription:
      "Her proje mühendislik dokümantasyonu olarak yazıldı: neyi başarması gerektiği, nasıl kurulduğu, nasıl test edildiği ve sırada neyi değiştiririm.",
    projectsMetaDescription:
      "Ayberk Gerey’nin bulut ve altyapı projeleri; mimari diyagramlar, teknik kararlar ve test notlarıyla.",
    repository: "Depo",
    repositoryFor: "için",
    technologiesUsedIn: "Kullanılan teknolojiler",
    projectNotFound: "Proje bulunamadı",
    overview: "Genel bakış",
    problem: "Problem ve hedefler",
    architecture: "Mimari",
    implementation: "Uygulama",
    decisions: "Temel teknik kararlar",
    testing: "Test ve doğrulama",
    security: "Güvenlik",
    lessons: "Zorluklar ve çıkarılan dersler",
    future: "Sonraki adımlar",
    diagram: "Mimari diyagram",
    screenshots: "Ekran görüntüleri",
    stack: "Teknoloji yığını",
    githubRepository: "GitHub deposu",
    relatedVideo: "İlgili YouTube videosu",
    watchOnYouTube: "YouTube’da izle",
    fullSize: "Tam boyut",
    openDiagram: "Diyagramı tam boyutta yeni sekmede aç",
    openScreenshot: "Ekran görüntüsünü tam boyutta yeni sekmede aç",
    breadcrumb: "Sayfa yolu",
    projects: "Projeler",
    type: "Tür",
    primaryStack: "Ana yığın",
    documentation: "Dokümantasyon",
    sections: "bölüm",
    repositoryMeta: "Depo",
    viewOnGitHub: "GitHub’da gör",
    notPublished: "Yayımlanmadı",
    contents: "İçindekiler",
    technologies: "Teknolojiler",
    backToProjects: "Tüm projelere dön",
    notFoundEyebrow: "Hata 404",
    notFoundTitle: "Sayfa",
    notFoundTitleRest: "bulunamadı.",
    notFoundBody: "Bu sayfa yok veya taşındı.",
    backToHome: "Ana sayfaya dön",
    browseProjects: "Projelere bak",
  },
};

export const navItems: Record<Locale, { label: string; href: string }[]> = {
  en: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ],
  tr: [
    { label: "Ana sayfa", href: "/" },
    { label: "Projeler", href: "/projects" },
    { label: "Hakkında", href: "/about" },
  ],
};
