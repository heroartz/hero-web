import type {
  MethodologyStep,
  PortfolioProject,
  SkillGroup,
  SocialLink,
} from "@/types/portfolio";

export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: "nodesty",
    slug: "nodesty-cloud-platform",
    kind: "visual",
    category: "ui-ux",
    liveUrl: "https://nodesty.com",
    title: {
      tr: "Nodesty — Bulut Altyapı & Sunucu Platformu",
      en: "Nodesty — Cloud Infrastructure & Hosting Platform",
    },
    subtitle: {
      tr: "Ryzen & EPYC VPS, dedicated sunucu ve web hosting için ürün arayüzü",
      en: "Product interface for Ryzen & EPYC VPS, dedicated servers & web hosting",
    },
    summary: {
      tr: "AMD Ryzen 9 9950X ve EPYC tabanlı VPS, dedicated sunucu ve web hosting paketlerini şeffaf kaynak karşılaştırması, lokasyon seçimi ve %99.95 uptime SLA vurgusuyla sunan modern bulut platformu arayüzü.",
      en: "A modern cloud hosting interface showcasing AMD Ryzen 9 9950X & EPYC VPS plans, dedicated servers, and web hosting with transparent resource comparison, region selection, and a 99.95% uptime SLA.",
    },
    year: "2026",
    client: { tr: "Nodesty", en: "Nodesty" },
    role: {
      tr: "UI/UX Tasarımcısı & Arayüz Mimarisi",
      en: "UI/UX Designer & Interface Architecture",
    },
    tools: ["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    tags: [
      { tr: "UI/UX Tasarım", en: "UI/UX Design" },
      { tr: "Bulut & SaaS", en: "Cloud & SaaS" },
      { tr: "Tasarım Sistemi", en: "Design System" },
    ],
    artworkVariant: "nodesty",
    accentGradient: "from-sky-500/35 via-blue-500/25 to-emerald-400/25",
    featured: true,
    challenge: {
      tr: "Ryzen 9 9950X ve AMD EPYC işlemci mimarileri, NVMe depolama kademeleri, DDoS koruması ve lokasyon seçeneklerini teknik kullanıcıları yavaşlatmadan, yeni kullanıcıları ise karmaşaya boğmadan net bir karar akışında toplamak.",
      en: "Organizing Ryzen 9 9950X and AMD EPYC compute tiers, NVMe storage specs, DDoS protection, and region options into one crisp decision flow that serves power users without overwhelming newcomers.",
    },
    solution: {
      tr: "Modüler paket karşılaştırma matrisi, hızlı kaynak/lokasyon filtreleri, yüksek kontrastlı karanlık arayüz hiyerarşisi ve net SLA güven göstergeleriyle ölçeklenebilir bir UI/UX sistemi kurgulandı.",
      en: "Crafted a scalable UI/UX system built around modular plan comparison matrices, instant spec and region selectors, high-contrast dark-mode hierarchy, and unmistakable uptime SLA trust cues.",
    },
    deliverables: [
      {
        tr: "Uçtan Uca Web Platformu UI/UX Tasarımı",
        en: "End-to-End Web Platform UI/UX Design",
      },
      {
        tr: "VPS, Dedicated & Web Hosting Karşılaştırma Akışları",
        en: "VPS, Dedicated & Web Hosting Comparison Flows",
      },
      {
        tr: "Ölçeklenebilir Bileşen & Tasarım Sistemi",
        en: "Scalable Component & Design System",
      },
    ],
    metrics: [
      { label: { tr: "Uptime SLA", en: "Uptime SLA" }, value: "99.95%" },
      { label: { tr: "Ürün Ailesi", en: "Product Lines" }, value: "4+" },
      { label: { tr: "Canlı Yayın", en: "Production" }, value: "Live" },
    ],
    processSteps: [
      {
        title: {
          tr: "Bilgi Mimarisi & Paket Hiyerarşisi",
          en: "Information Architecture & Plan Hierarchy",
        },
        description: {
          tr: "VPS, dedicated ve web hosting ürün grupları kullanıcı senaryolarına göre ayrıştırılarak en kritik teknik değerler ilk bakışta taranabilir hâle getirildi.",
          en: "Structured VPS, dedicated, and web hosting tiers around user intent so core hardware and network specs scan cleanly at a glance.",
        },
      },
      {
        title: {
          tr: "Dönüşüm Odaklı Karşılaştırma Arayüzü",
          en: "Conversion-Focused Comparison UI",
        },
        description: {
          tr: "Çekirdek, RAM, NVMe, lokasyon ve fiyat verileri sabit genişlikli tipografi (tabular-nums) ve net aksiyon düğmeleriyle hizalandı.",
          en: "Aligned vCPU, RAM, NVMe, location, and pricing tables with tabular numerals and clear primary actions to eliminate purchase friction.",
        },
      },
      {
        title: {
          tr: "Duyarlı Görsel Sistem & Yayına Alım",
          en: "Responsive Visual System & Launch",
        },
        description: {
          tr: "Masaüstü ve mobilde tutarlı teknik estetiği koruyan yeniden kullanılabilir arayüz bileşenleri ile nodesty.com üzerinde canlıya alındı.",
          en: "Shipped live on nodesty.com with reusable responsive components preserving crisp technical clarity across desktop and mobile.",
        },
      },
    ],
  },
  {
    id: "mineplex-whats-new",
    slug: "mineplex-whats-new-soundtrack",
    kind: "audio",
    category: "production",
    title: {
      tr: "What's New in Mineplex? — Orijinal Müzik & Ses Prodüksiyonu",
      en: "What's New in Mineplex? — Original Music & Audio Production",
    },
    subtitle: {
      tr: "Mineplex Games resmi duyuru videosu için özgün beste ve miksaj",
      en: "Original score & audio production for Mineplex Games' official reveal",
    },
    summary: {
      tr: "Mineplex'in yeni dönemini, Clans, Ranks, Progression ve Communities güncellemelerini tanıtan resmi 'What's New in Mineplex?' videosu için bestelenip prodüksiyonu üstlenilen özgün müzik çalışması.",
      en: "Original soundtrack composed and produced for Mineplex Games' official 'What's New in Mineplex?' video—scoring the network's new era across Clans, Ranks, Progression, and Communities.",
    },
    year: "2026",
    client: { tr: "Mineplex Games", en: "Mineplex Games" },
    role: {
      tr: "Besteci & Müzik Prodüktörü (Music by Hero)",
      en: "Composer & Music Producer (Music by Hero)",
    },
    tools: ["Ableton Live", "FL Studio", "Serum", "FabFilter", "Mastering"],
    tags: [
      { tr: "Orijinal Müzik", en: "Original Score" },
      { tr: "Oyun & Medya Sesi", en: "Game & Media Audio" },
      { tr: "Miks & Mastering", en: "Mix & Master" },
    ],
    artworkVariant: "mineplex-ost",
    accentGradient: "from-violet-500/35 via-indigo-400/25 to-sky-400/30",
    featured: true,
    challenge: {
      tr: "7 dakikayı aşan kapsamlı bir anlatıcı (voiceover) ve oyun içi tanıtım videosunda izleyici enerjisini baştan sona canlı tutarken konuşma frekanslarıyla çakışmayan, Mineplex'in yeni dönem ruhunu yansıtan akıcı bir müzik dili kurmak.",
      en: "Maintaining energy across a 7+ minute narrated reveal and gameplay showcase while leaving clean vocal headroom and defining a fresh sonic identity for Mineplex's next chapter.",
    },
    solution: {
      tr: "Anlatımın temposuna ve bölüm geçişlerine (Clans, Ranks, Progression, Communities) göre dinamik olarak nefes alan çok katmanlı aranjman, temiz orta-frekans miks dengesi ve yayın standardında mastering ile kurguya birebir oturan bir prodüksiyon üretildi.",
      en: "Built a dynamic multi-section arrangement tailored to segment transitions (Clans, Ranks, Progression, Communities), mixed with disciplined midrange clarity for voiceover and finished with a broadcast-ready master.",
    },
    deliverables: [
      {
        tr: "Resmi Duyuru Videosu Orijinal Müziği (07:41)",
        en: "Official Reveal Video Original Score (07:41)",
      },
      {
        tr: "Voiceover Uyumlu Miks & Yayın Masterı",
        en: "Voiceover-Safe Mix & Broadcast Master",
      },
      {
        tr: "Bölüm Geçişlerine Uyarlı Dinamik Aranjman",
        en: "Section-Synced Dynamic Arrangement",
      },
    ],
    metrics: [
      { label: { tr: "Video Süresi", en: "Runtime" }, value: "07:41" },
      { label: { tr: "Kredi", en: "Credit" }, value: "Music" },
      { label: { tr: "Platform", en: "Platform" }, value: "YouTube" },
    ],
    processSteps: [
      {
        title: {
          tr: "Kurgu & Anlatım Temposu Analizi",
          en: "Edit & Narrative Pacing Analysis",
        },
        description: {
          tr: "Video akışı ve duyuru başlıkları haritalanarak yükseliş, geçiş ve nefes alma noktaları zaman çizelgesine göre planlandı.",
          en: "Mapped the video structure and reveal chapters to align harmonic lifts, transitions, and breathing room with the edit.",
        },
      },
      {
        title: {
          tr: "Beste, Armoni & Ses Paleti",
          en: "Composition, Harmony & Sonic Palette",
        },
        description: {
          tr: "Mineplex topluluğuna tanıdık sıcaklıkta, aynı zamanda modern ve enerjik bir atmosfer sunan synth ve ritmik katmanlar bestelendi.",
          en: "Composed modern, upbeat synth and rhythmic layers balancing community nostalgia with a crisp, forward-looking tone.",
        },
      },
      {
        title: {
          tr: "Anlatıcı Odaklı Miks & Mastering",
          en: "Voiceover-Safe Mixing & Mastering",
        },
        description: {
          tr: "Konuşma netliğini öne çıkaran frekans dengelemesi ve YouTube ses yüksekliği (LUFS) hedeflerine uygun son mastering tamamlandı.",
          en: "Sculpted vocal-pocket EQ balance so narration stays effortless to follow, finalized to YouTube loudness standards.",
        },
      },
    ],
    youtube: {
      videoId: "vLPadeEIoPA",
      url: "https://www.youtube.com/watch?v=vLPadeEIoPA&t=3s",
      startSeconds: 3,
      durationFormatted: "07:41",
      channel: "Mineplex Games",
      creditRole: {
        tr: "Müzik Prodüksiyonu: Hero · Mineplex Games Resmi Kanalı",
        en: "Music by Hero · Mineplex Games Official Channel",
      },
    },
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "ui-ux",
    discipline: "ui-ux",
    title: { tr: "UI/UX & Dijital Ürün", en: "UI/UX & Digital Product" },
    subtitle: {
      tr: "Etkileşim Mimarisi · Tasarım Sistemleri · Frontend",
      en: "Interaction Architecture · Design Systems · Frontend",
    },
    description: {
      tr: "Araştırmadan piksel hassasiyetinde üretime hazır bileşenlere kadar yüksek etkileşimli web ve mobil ürün deneyimleri tasarlıyor, kodla prototipliyorum.",
      en: "Designing and code-prototyping high-craft web and mobile products—from user research to production-ready component libraries.",
    },
    tools: [
      {
        name: "Figma",
        level: 98,
        note: {
          tr: "Tasarım Sistemleri & Değişkenler",
          en: "Design Systems & Variables",
        },
      },
      {
        name: "Framer",
        level: 92,
        note: {
          tr: "Akışkan İnteraktif Prototipler",
          en: "Fluid Interactive Prototypes",
        },
      },
      {
        name: "React / TypeScript",
        level: 90,
        note: {
          tr: "Tasarım Mühendisliği & UI Kodu",
          en: "Design Engineering & UI Code",
        },
      },
      {
        name: "Tailwind & Motion",
        level: 94,
        note: {
          tr: "Mikro Etkileşim & Yay Fiziği",
          en: "Micro-Interactions & Springs",
        },
      },
    ],
    highlights: [
      { tr: "Modüler Tasarım Sistemleri", en: "Modular Design Systems" },
      { tr: "Erişilebilirlik (WCAG)", en: "Accessibility (WCAG)" },
      { tr: "Etkileşimli Prototipleme", en: "Interactive Prototyping" },
    ],
  },
  {
    id: "graphic",
    discipline: "graphic",
    title: { tr: "Grafik & Görsel Yönetmenlik", en: "Graphic & Art Direction" },
    subtitle: {
      tr: "Marka Kimliği · Tipografi · 3D Estetik",
      en: "Brand Identity · Typography · 3D Craft",
    },
    description: {
      tr: "Markalar için akılda kalıcı kimlik sistemleri, editoryal düzenler, ambalaj tasarımları ve fotogerçekçi 3D görsel evrenler kurguluyorum.",
      en: "Crafting memorable visual identities, Swiss-inspired editorial layouts, packaging systems, and tactile 3D imagery.",
    },
    tools: [
      {
        name: "Adobe Creative Suite",
        level: 96,
        note: {
          tr: "Illustrator, Photoshop, InDesign, AE",
          en: "Illustrator, Photoshop, InDesign, AE",
        },
      },
      {
        name: "Blender 3D",
        level: 88,
        note: {
          tr: "Cam Materyal, Işık & Ürün Render",
          en: "Glass Shaders, Lighting & Product Renders",
        },
      },
      {
        name: "Tipografi & Grid",
        level: 95,
        note: {
          tr: "Marka & Editoryal Sistemler",
          en: "Brand & Editorial Systems",
        },
      },
    ],
    highlights: [
      { tr: "Marka Kimliği", en: "Brand Identity" },
      { tr: "3D & Optik Render", en: "3D & Optical Renders" },
      { tr: "Kinetik Tipografi", en: "Kinetic Typography" },
    ],
  },
  {
    id: "production",
    discipline: "production",
    title: { tr: "Prodüksiyon & Ses Tasarımı", en: "Production & Sound Design" },
    subtitle: {
      tr: "Müzik Prodüksiyonu · Sonic Branding · Medya",
      en: "Music Production · Sonic Branding · Media",
    },
    description: {
      tr: "Orijinal elektronik & ambient bestelerden dijital ürünler için mikro ses kütüphanelerine ve renk derecelendirilmiş video kurgusuna kadar işitsel-görsel hikâyeler üretiyorum.",
      en: "Producing original electronic & ambient scores, tactile UI sound kits, and color-graded audiovisual narratives.",
    },
    tools: [
      {
        name: "Ableton Live",
        level: 95,
        note: {
          tr: "Sentez, Düzenleme & Canlı Set",
          en: "Synthesis, Arrangement & Live",
        },
      },
      {
        name: "FL Studio",
        level: 91,
        note: {
          tr: "Ritim Programlama & Beat Tasarımı",
          en: "Rhythm Programming & Beat Craft",
        },
      },
      {
        name: "DaVinci Resolve",
        level: 89,
        note: {
          tr: "Kurgu, Renk & Ses Senkronizasyonu",
          en: "Editing, Color & Audio Sync",
        },
      },
    ],
    highlights: [
      { tr: "Orijinal Beste & Miks", en: "Original Scores & Mixing" },
      { tr: "Marka Ses Kimliği", en: "Sonic Branding" },
      { tr: "Video & Renk Kurgu", en: "Film & Color Grading" },
    ],
  },
];

export const METHODOLOGY_STEPS: readonly MethodologyStep[] = [
  {
    number: "01",
    title: { tr: "Keşif & Konsept", en: "Discovery & Concept" },
    subtitle: {
      tr: "Anlamı ve duyguyu netleştirme",
      en: "Clarifying intent and emotion",
    },
    description: {
      tr: "Projenin hedef kitlesini, marka sesini ve teknik sınırlarını derinlemesine analiz ederek görsel ve işitsel yönü tek bir yaratıcı eksende toplarım.",
      en: "Analyzing audience behavior, brand voice, and technical scope to align visual and sonic direction around one clear creative thesis.",
    },
    disciplines: ["ui-ux", "graphic", "production"],
  },
  {
    number: "02",
    title: {
      tr: "Görsel & Sistem Mimarisi",
      en: "Visual & System Architecture",
    },
    subtitle: {
      tr: "Tipografi, ışık ve bileşen düzeni",
      en: "Typography, light, and components",
    },
    description: {
      tr: "Güçlü bir ızgara sistemi, rafine renk paleti ve ölçeklenebilir arayüz bileşenleriyle hem estetik hem sürdürülebilir tasarım dilini kurarım.",
      en: "Building enduring design languages with disciplined grids, optical material hierarchy, and scalable interface components.",
    },
    disciplines: ["graphic", "ui-ux"],
  },
  {
    number: "03",
    title: { tr: "Hareket & Ses Katmanı", en: "Motion & Sonic Layer" },
    subtitle: {
      tr: "Ürüne ritim ve derinlik kazandırma",
      en: "Giving experiences rhythm and depth",
    },
    description: {
      tr: "Yay fiziğiyle nefes alan mikro animasyonlar, etkileşimli kod prototipleri ve atmosferi tamamlayan özgün ses tasarımıyla deneyimi canlandırırım.",
      en: "Bringing static work alive through spring-driven motion, interactive code prototypes, and bespoke soundscapes.",
    },
    disciplines: ["ui-ux", "production"],
  },
  {
    number: "04",
    title: { tr: "Rafine Teslimat", en: "Refined Delivery" },
    subtitle: {
      tr: "Üretime hazır mükemmeliyet",
      en: "Production-ready precision",
    },
    description: {
      tr: "Temiz TypeScript bileşenleri, baskıya hazır grafik dosyaları veya mastering'i tamamlanmış ses stem'leriyle eksiksiz teslimat sağlarım.",
      en: "Delivering strict TypeScript components, print-ready artwork, or mastered 24-bit audio stems built to perform in the real world.",
    },
    disciplines: ["ui-ux", "graphic", "production"],
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "behance",
    name: "Behance",
    handle: "@canerkaya.studio",
    url: "https://behance.net",
    category: { tr: "Görsel & Marka", en: "Brand & Visual" },
  },
  {
    id: "dribbble",
    name: "Dribbble",
    handle: "dribbble.com/canerkaya",
    url: "https://dribbble.com",
    category: { tr: "UI/UX & Hareket", en: "UI/UX & Motion" },
  },
  {
    id: "soundcloud",
    name: "SoundCloud",
    handle: "soundcloud.com/canerkaya",
    url: "https://soundcloud.com",
    category: { tr: "Demolar & Setler", en: "Demos & Sets" },
  },
  {
    id: "spotify",
    name: "Spotify",
    handle: "Caner Kaya — Artist",
    url: "https://open.spotify.com",
    category: { tr: "Yayınlanan Parçalar", en: "Released Tracks" },
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "in/canerkaya-design",
    url: "https://linkedin.com",
    category: { tr: "Profesyonel Ağ", en: "Professional Network" },
  },
  {
    id: "github",
    name: "GitHub",
    handle: "github.com/canerkaya",
    url: "https://github.com",
    category: { tr: "Design Engineering", en: "Design Engineering" },
  },
];
