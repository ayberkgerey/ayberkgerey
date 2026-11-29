import { about, certifications, experience, profile, skills } from "@/data/profile";
import type { Certification, ExperienceItem, SkillGroup } from "@/types/content";

export const profileTr = {
  ...profile,
  role: "Yazılım mühendisi, bulut mimarisine geçiyor",
  label: "Yazılım mühendisi → Bulut mimarisi",
  headline: "Yazılım yazmaktan sistem tasarlamaya.",
  headlineHighlight: "sistem tasarlamaya.",
  intro:
    "Yazılım mühendisiyim; bulut mimarisine genişliyorum. AWS ve Terraform ile elde projeler kuruyor, arkasındaki mühendislik kararlarını yazıyorum.",
  portrait: {
    ...profile.portrait,
    alt: "Ayberk Gerey’nin portresi",
  },
  focusAreas: [
    "AWS mimarisi",
    "Terraform",
    "Bulut ağları",
    "Altyapı olarak kod",
    "Sistem tasarımı",
  ],
  focusStack: [
    { name: "AWS", detail: "Bulut mimarisi", icon: "aws" },
    { name: "Terraform", detail: "Altyapı olarak kod", icon: "terraform" },
    { name: "Kubernetes", detail: "Orkestrasyon", icon: "kubernetes" },
    { name: "Docker", detail: "Konteynerler", icon: "docker" },
    { name: "System Design", detail: "Mimari", icon: "system-design" },
  ] as const,
  journeyTitle: "Koddan buluta.",
  journeySummary: [
    "Kariyerimin ilk döneminde lojistik, siber güvenlik, IoT ve yapay zekâ ürünleri için mobil ve web uygulamaları yazdım.",
    "Aynı ürün bakışını şimdi altyapıya taşıyorum: AWS ortamları tasarlıyor, Terraform ile kodluyor, ödünleşimleri yazıyorum.",
  ],
  journeyStages: [
    {
      label: "2020 – 2026",
      title: "Yazılım mühendisliği",
      text: "React Native, TypeScript, Kotlin, Swift ve Angular ile mobil ve web uygulamaları.",
    },
    {
      label: "Şimdi",
      title: "Bulut temelleri",
      text: "Gerçek ortamlarda kurulmuş ve hata senaryolarıyla denenmiş AWS mimarisi ve Terraform.",
    },
    {
      label: "Yön",
      title: "Bulut mimarisi",
      text: "Erişilebilirlik, güvenlik ve maliyet için sistem tasarlamak; kararları yazılı bırakmak.",
    },
  ],
};

export const aboutTr: typeof about = {
  introduction: [
    "Üç yıllık mobil ve web deneyimi olan, ürün odaklı bir yazılım geliştiriciyim. Şimdi odak noktam bulut ve çözüm mühendisliği.",
    "Bu site o işin kaydı: kurduğum sistemler, neden bu şekilde şekillendikleri ve kırıldıklarında ne öğrendiğim.",
  ],
  softwareBackground: [
    "Geçmişim uygulama geliştirmede. React Native, TypeScript, Kotlin, Swift ve Angular kullandım; havacılık, lojistik, siber güvenlik, IoT ve yapay zekâ ürünlerinde çalıştım.",
    "Bu iş Bluetooth Low Energy ile donanım kontrolünden harita tabanlı Android uygulamalarına, güvenlik testi raporlama platformuna ve yapay zekâ destekli bir yol haritası ürününe kadar uzandı.",
  ],
  transition: [
    "Aynı ürün bakışını şimdi uygulamaların altındaki altyapıya uyguluyorum: trafik onlara nasıl ulaşır, bir parça düştüğünde nasıl ayakta kalırlar, kimin neye erişimi vardır.",
    "AWS, Terraform, Docker, Kubernetes ve gözlemlenebilirliği elde projelerle öğreniyor, her birini mimarisi, testleri ve yeniden bakacağım kararlarıyla yazıyorum.",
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
      "Pegasus Airlines ile doğrudan çalışarak müşteriye dönük yazılım çözümlerine katkı verdim ve proje gereksinimlerini karşıladım.",
      "Projeleri sıfırdan başlatıp uygulama ve üretime hazırlık aşamasına kadar bağımsız yürüttüm.",
      "Proje gereksinimlerine ve teknik ihtiyaçlara göre uygulama mimarileri tasarladım ve uyguladım.",
      "3 mobil ve 2 full-stack projede yazılım yaşam döngüsünün farklı aşamalarına katkı verdim.",
      "React Native (TypeScript/TSX), Swift, Kotlin, .NET ve Next.js ile uygulama geliştirdim.",
    ],
  },
  {
    ...experience[1],
    role: "Yazılım ve iş geliştirici",
    employmentType: employmentType[experience[1].employmentType] ?? experience[1].employmentType,
    location: "Göteborg, İsveç · Uzaktan",
    highlights: [
      "Erken aşama bir girişimde yarı zamanlı çalışarak, kullanıcı hedeflerine göre kişiselleştirilmiş yol haritaları üreten bir yapay zekâ platformunun planlama, kurulum ve ön yüz geliştirme işlerine katıldım.",
      "Yoldaş mobil uygulama için MVP’lerin kurulmasına yardım ettim.",
      "Uluslararası bir ekiple şirketin temellerini atmaya, strateji tartışmalarına, iş geliştirme toplantılarına ve ekip hizasına katkı verdim.",
    ],
  },
  {
    ...experience[2],
    role: "Ön yüz geliştirici",
    employmentType: employmentType[experience[2].employmentType] ?? experience[2].employmentType,
    location: "Uzaktan",
    highlights: [
      "Müşteri şirketler için sızma testleri dahil siber güvenlik testlerini yöneten ve raporlayan bir web uygulamasını geliştirdim ve sürdürdüm.",
      "Yapılan güvenlik testlerini izleme, yönetme ve bunlardan rapor üretme özelliklerini uyguladım.",
    ],
  },
  {
    ...experience[3],
    role: "Web ve mobil geliştirici",
    employmentType: employmentType[experience[3].employmentType] ?? experience[3].employmentType,
    location: "Türkiye · Uzaktan",
    highlights: [
      "Sevkiyat, konteyner ve ticari sözleşmeleri kapsayan kargo takip ve lojistik ürünlerine katkı verdim.",
      "Angular web uygulamasında ve HTML, CSS, JavaScript iniş sayfasında özellik geliştirdim ve hataları giderdim.",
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
      "Bluetooth Low Energy üzerinden bir hava temizleme cihazına bağlanan mobil uygulama için React Native işlevleri yazdım.",
      "Kullanıcıların cihaz işlemlerini uzaktan izlemesini ve kontrol etmesini sağladım.",
    ],
  },
  {
    ...experience[5],
    role: "Android geliştirici",
    employmentType: employmentType[experience[5].employmentType] ?? experience[5].employmentType,
    location: "Zonguldak, Türkiye",
    highlights: [
      "Üniversite projesinde Türkiye’nin resmi deprem risk haritasını Google Maps üzerine özel bir KML katmanı olarak oturtan bir Android uygulaması yazdım.",
      "Kullanıcıların bulunduğu konumun sismik risk düzeyini görmesini ve bina güvenliği rehberine ulaşmasını sağladım.",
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
