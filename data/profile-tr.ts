/**
 * Turkish profile and about copy, kept for a later locale switch. The live site is English-only.
 */
import { about, certifications, experience, profile, skills } from "@/data/profile";
import type { Certification, ExperienceItem, SkillGroup } from "@/types/content";

export const profileTr = {
  ...profile,
  role: "Yazılım mühendisi · bulut mimarisine geçiş",
  label: "Yazılım mühendisi → Bulut mimarisi",
  headline: "Uygulama geliştirmekten sistem tasarlamaya.",
  headlineHighlight: "sistem tasarlamaya.",
  intro:
    "Yazılım mühendisiyim. Odakımı bulut mimarisine kaydırıyorum: AWS ve Terraform ile sistemler kuruyor, aldığım teknik kararları burada açıkça yazıyorum.",
  portrait: {
    ...profile.portrait,
    alt: "Ayberk Gerey’nin portresi",
  },
  focusAreas: [
    "AWS mimarisi",
    "Terraform",
    "Bulut ağları",
    "Infrastructure as Code",
    "Sistem tasarımı",
  ],
  focusStack: [
    { name: "AWS", detail: "Bulut mimarisi", icon: "aws" },
    { name: "Terraform", detail: "Infrastructure as Code", icon: "terraform" },
    { name: "Kubernetes", detail: "Orkestrasyon", icon: "kubernetes" },
    { name: "Docker", detail: "Konteyner", icon: "docker" },
    { name: "System Design", detail: "Mimari", icon: "system-design" },
  ] as const,
  journeyTitle: "Koddan buluta.",
  journeySummary: [
    "Kariyerimin ilk yıllarında lojistik, siber güvenlik, IoT ve yapay zekâ ürünlerinde mobil ve web uygulamaları geliştirdim.",
    "Bu deneyimi şimdi altyapıya taşıyorum: AWS ortamlarını tasarlıyor, Terraform ile tanımlıyor ve her tercihin gerekçesini yazıyorum.",
  ],
  journeyStages: [
    {
      label: "2020 – 2026",
      title: "Yazılım mühendisliği",
      text: "React Native, TypeScript, Kotlin, Swift ve Angular ile mobil ve web uygulamaları geliştirdim.",
    },
    {
      label: "Şimdi",
      title: "Bulut temelleri",
      text: "Gerçek AWS ortamlarında mimari kuruyor, Terraform ile tanımlıyor ve hata senaryolarını deniyorum.",
    },
    {
      label: "Hedef",
      title: "Bulut mimarisi",
      text: "Erişilebilir, güvenli ve maliyetini bilerek yönetilen sistemler tasarlamak; kararları yazılı bırakmak.",
    },
  ],
  learningHighlights: [
    "GitHub Actions",
    "GHCR",
    "OIDC",
    "Terraform",
    "Docker",
    "SSM",
    "SQS",
    "Lambda",
  ],
  recentLearnings: [
    {
      skill: "GitHub Actions",
      text: "Her main push’ında test, derleme ve dağıtım çalışan bir CI/CD hattı kurdum. Dosyaları elle kopyalamıyorum.",
      projectSlug: "aws-3tier-taskapp",
      projectLabel: "Task It Up",
      metal: "steel",
    },
    {
      skill: "GHCR",
      text: "Docker imajlarını commit SHA ile GitHub Container Registry’ye yayımlıyorum; sunucu bilinen bir derlemeyi çalıştırıyor.",
      projectSlug: "aws-3tier-taskapp",
      projectLabel: "Task It Up",
      metal: "platinum",
    },
    {
      skill: "GitHub OIDC",
      text: "GitHub, iş süresince bir AWS rolü alıyor. Secret’larda uzun ömürlü erişim anahtarı yok.",
      projectSlug: "aws-3tier-taskapp",
      projectLabel: "Task It Up",
      metal: "gold",
    },
    {
      skill: "AWS Systems Manager",
      text: "SSH açmadan dağıtım yapıyor ve kabuğa giriyorum. 22. port kapalı kalıyor.",
      projectSlug: "aws-3tier-taskapp",
      projectLabel: "Task It Up",
      metal: "gunmetal",
    },
    {
      skill: "Terraform",
      text: "VPC, EC2 ve IAM rolleri planlayıp yeniden kurabildiğim kod.",
      projectSlug: "aws-3tier-taskapp",
      projectLabel: "Task It Up",
      metal: "copper",
    },
    {
      skill: "SQS, Lambda, DLQ",
      text: "Siparişler kuyrukta bekliyor. Üç başarısız alımdan sonra zehirli mesaj kaybolmuyor, ayrı tutuluyor.",
      projectSlug: "ecommerce-order-reliability",
      projectLabel: "Sipariş güvenilirliği",
      metal: "palladium",
    },
  ],
};

export const aboutTr: typeof about = {
  introduction: [
    "Üç yıldır mobil ve web tarafında, ürünün gerçekten işe yaramasına odaklanarak yazılım geliştiriyorum. Şu an bu deneyimi bulut ve çözüm mimarisine taşıyorum.",
    "Bu sitede kurduğum sistemleri, neden bu şekilde tasarladığımı ve bir şey kırıldığında ne öğrendiğimi yazıyorum.",
  ],
  softwareBackground: [
    "Temelim uygulama geliştirme. React Native, TypeScript, Kotlin, Swift ve Angular ile çalıştım; havacılık, lojistik, siber güvenlik, IoT ve yapay zekâ ürünlerinde yer aldım.",
    "Bu süreçte Bluetooth Low Energy ile cihaz kontrolünden harita tabanlı bir Android uygulamasına, güvenlik testi raporlama platformundan yapay zekâ destekli bir yol haritası ürününe kadar farklı işler yaptım.",
  ],
  transition: [
    "Aynı yaklaşımı şimdi uygulamaların altındaki altyapıya uyguluyorum: trafik sisteme nasıl girer, bir parça düştüğünde sistem ayakta kalır mı, kim neye erişebilir.",
    "AWS, Terraform, Docker, Kubernetes ve gözlemlenebilirliği kendi kurduğum projelerle öğreniyor; her birinin mimarisini, testlerini ve tekrar bakacağım kararlarını yazıyorum.",
  ],
};

const employmentType: Record<string, string> = {
  "Full-time": "Tam zamanlı",
  Freelance: "Serbest",
  Internship: "Staj",
};

export const experienceTr: ExperienceItem[] = [
  {
    ...experience[0],
    role: "Yazılım geliştirici",
    employmentType: employmentType[experience[0].employmentType] ?? experience[0].employmentType,
    location: "İstanbul, Türkiye · Uzaktan",
    highlights: [
      "Pegasus Airlines ile doğrudan çalıştım ve müşteriye dönük yazılımların gereksinimlerini karşıladım.",
      "Projeleri sıfırdan başlatıp uygulama ve üretime hazırlık aşamasına kadar bağımsız yürüttüm.",
      "Gereksinimlere ve teknik ihtiyaçlara göre uygulama mimarileri tasarladım ve hayata geçirdim.",
      "Üç mobil ve iki full-stack projede yazılım yaşam döngüsünün farklı aşamalarında çalıştım.",
      "React Native (TypeScript/TSX), Swift, Kotlin, .NET ve Next.js ile uygulama geliştirdim.",
    ],
  },
  {
    ...experience[1],
    role: "Yazılım ve iş geliştirici",
    employmentType: employmentType[experience[1].employmentType] ?? experience[1].employmentType,
    location: "Göteborg, İsveç · Uzaktan",
    highlights: [
      "Erken aşama bir girişimde yarı zamanlı çalıştım. Kullanıcı hedeflerine göre kişiselleştirilmiş yol haritaları üreten bir yapay zekâ platformunun planlama, kurulum ve ön yüz geliştirmesinde yer aldım.",
      "Yoldaş mobil uygulamanın MVP’lerini kurmaya yardımcı oldum.",
      "Uluslararası bir ekiple şirketin temellerini atarken strateji, iş geliştirme ve ekip hizası toplantılarına katıldım.",
    ],
  },
  {
    ...experience[2],
    role: "Ön yüz geliştirici",
    employmentType: employmentType[experience[2].employmentType] ?? experience[2].employmentType,
    location: "Uzaktan",
    highlights: [
      "Müşteri şirketler için sızma testleri dahil siber güvenlik testlerini yöneten ve raporlayan bir web uygulamasını geliştirdim ve sürdürdüm.",
      "Yapılan güvenlik testlerini izleme, yönetme ve bunlardan rapor üretme özelliklerini ekledim.",
    ],
  },
  {
    ...experience[3],
    role: "Web ve mobil geliştirici",
    employmentType: employmentType[experience[3].employmentType] ?? experience[3].employmentType,
    location: "Türkiye · Uzaktan",
    highlights: [
      "Sevkiyat, konteyner ve ticari sözleşmeleri kapsayan kargo takip ve lojistik ürünlerinde çalıştım.",
      "Angular web uygulamasında ve HTML, CSS, JavaScript ile hazırlanan iniş sayfasında özellik geliştirdim, hataları giderdim.",
      "SSH üzerinden sunucu dağıtımlarını yönettim ve sürüm güncellemelerini yayınladım.",
      "Şirketin mobil uygulamasının MVP’sini React Native ile tamamladım.",
    ],
  },
  {
    ...experience[4],
    role: "Mobil geliştirici",
    employmentType: employmentType[experience[4].employmentType] ?? experience[4].employmentType,
    location: "Uzaktan",
    highlights: [
      "Bluetooth Low Energy üzerinden bir hava temizleme cihazına bağlanan mobil uygulamada React Native tarafını yazdım.",
      "Kullanıcıların cihazı uzaktan izlemesini ve kontrol etmesini sağladım.",
    ],
  },
  {
    ...experience[5],
    role: "Android geliştirici",
    employmentType: employmentType[experience[5].employmentType] ?? experience[5].employmentType,
    location: "Zonguldak, Türkiye",
    highlights: [
      "Üniversite projesinde Türkiye’nin resmi deprem risk haritasını Google Maps üzerine özel bir KML katmanı olarak yerleştiren bir Android uygulaması yazdım.",
      "Kullanıcılar bulunduğu konumun sismik risk düzeyini görebiliyor ve bina güvenliği rehberine ulaşabiliyor.",
    ],
  },
];

export const skillsTr: SkillGroup[] = [
  {
    label: "Bulut ve altyapı",
    items: skills[0].items,
  },
  {
    label: "Uygulama geliştirme",
    items: skills[1].items,
  },
];

export const certificationsTr: Certification[] = certifications;
