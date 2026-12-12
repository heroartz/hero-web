import type { FilterCategory, Locale } from "@/types/portfolio";

export interface Dictionary {
  brand: {
    name: string;
    monogram: string;
    roleShort: string;
  };
  nav: {
    projects: string;
    skills: string;
    about: string;
    contact: string;
    themeLight: string;
    themeDark: string;
    menu: string;
    close: string;
  };
  hero: {
    availability: string;
    disciplines: readonly [string, string, string];
    headlineLead: string;
    headlineAccent: string;
    headlineEnd: string;
    manifesto: string;
    ctaProjects: string;
    ctaContact: string;
    pillars: readonly {
      tag: string;
      title: string;
      desc: string;
    }[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<FilterCategory, string>;
    inspectCase: string;
    audioPreviewHint: string;
    playing: string;
    paused: string;
    details: string;
    modal: {
      client: string;
      role: string;
      year: string;
      challenge: string;
      solution: string;
      process: string;
      deliverables: string;
      tools: string;
      close: string;
      listenHint: string;
    };
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    synergyTitle: string;
    synergyBody: string;
    synergyStats: readonly { value: string; label: string }[];
    liveSynthLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bioHeading: string;
    bioP1: string;
    bioP2: string;
    locationLabel: string;
    locationValue: string;
    focusLabel: string;
    focusValue: string;
    workflowTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: readonly { id: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    directEmailLabel: string;
    copyEmail: string;
    copied: string;
    socialsTitle: string;
  };
  footer: {
    note: string;
    backToTop: string;
    rights: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  tr: {
    brand: {
      name: "Caner Kaya",
      monogram: "CK",
      roleShort: "Tasarım & Prodüksiyon",
    },
    nav: {
      projects: "Projeler",
      skills: "Yetenekler",
      about: "Hakkımda",
      contact: "İletişim",
      themeLight: "Açık moda geç",
      themeDark: "Koyu moda geç",
      menu: "Menü",
      close: "Kapat",
    },
    hero: {
      availability: "2026 projeleri ve yaratıcı iş birlikleri için müsait",
      disciplines: ["Grafik Tasarımcı", "UI/UX Tasarımcısı", "Prodüktör"],
      headlineLead: "Işık, arayüz ve sesin",
      headlineAccent: "akışkan kesişimi.",
      headlineEnd: "",
      manifesto:
        "Görsel İletişim, Dijital Ürün Deneyimi ve Ses/Medya Prodüksiyonu disiplinlerini tek bir estetik dil altında birleştiriyorum. Piksel hassasiyetinde arayüzlerden akılda kalıcı marka kimliklerine ve atmosferik ses dünyalarına uzanan bütünsel deneyimler üretiyorum.",
      ctaProjects: "Projeleri İncele",
      ctaContact: "İletişime Geç",
      pillars: [
        {
          tag: "01 · Görsel İletişim",
          title: "Grafik & Marka Kimliği",
          desc: "Tipografik sistemler, 3D ambalaj ve sergi kimlikleri",
        },
        {
          tag: "02 · Dijital Ürün",
          title: "UI/UX & Design Engineering",
          desc: "Tasarım sistemleri, mikro etkileşim ve React/TS prototipleri",
        },
        {
          tag: "03 · Ses & Medya",
          title: "Müzik & Ses Prodüksiyonu",
          desc: "Orijinal besteler, sonic branding ve görsel-işitsel kurgu",
        },
      ],
    },
    portfolio: {
      eyebrow: "Seçili İşler",
      title: "Disiplinler Arası Portfolyo",
      subtitle:
        "Dijital ürün arayüzleri, marka kimliği çalışmaları ve doğrudan tarayıcıda dinleyebileceğiniz orijinal ses prodüksiyonları.",
      filters: {
        all: "Tümü",
        "ui-ux": "UI/UX Tasarım",
        graphic: "Grafik & Marka Kimliği",
        production: "Prodüksiyon & Ses",
      },
      inspectCase: "Detayları İncele",
      audioPreviewHint: "Canlı Web Audio sentez önizleme · Dalga formuna tıklayarak ilerleyin",
      playing: "Çalıyor",
      paused: "Dinle",
      details: "Notlar",
      modal: {
        client: "Müşteri / Bağlam",
        role: "Rol",
        year: "Yıl",
        challenge: "Problem & Bağlam",
        solution: "Yaratıcı Yaklaşım",
        process: "Tasarım & Prodüksiyon Süreci",
        deliverables: "Teslimatlar",
        tools: "Kullanılan Araçlar",
        close: "Pencereyi kapat",
        listenHint: "Parçayı kart üzerinden gerçek zamanlı dinleyebilirsiniz.",
      },
    },
    skills: {
      eyebrow: "Yetenekler & Araç Seti",
      title: "Çok Disiplinli Üretim Ekosistemi",
      subtitle:
        "Görsel estetik, yazılım hassasiyeti ve ses mühendisliğini aynı çalışma masasında buluşturan araçlar.",
      synergyTitle: "Tek Çatı, Sıfır Kopukluk",
      synergyBody:
        "Bir markanın görsel kimliğini kurarken aynı anda dijital arayüzünü prototipliyor ve lansman filminin ses atmosferini besteliyorum.",
      synergyStats: [
        { value: "8+", label: "Yıl Deneyim" },
        { value: "45+", label: "Tamamlanan Proje" },
        { value: "3", label: "Ana Disiplin" },
      ],
      liveSynthLabel: "Sinyal Zinciri Aktif",
    },
    about: {
      eyebrow: "Hakkımda & Süreç",
      title: "Estetik, İşlev ve Ritmin Dengesi",
      subtitle:
        "Her projeye yalnızca nasıl göründüğüyle değil; nasıl hissettirdiği, hareket ettiği ve duyulduğuyla yaklaşırım.",
      bioHeading: "Tasarım ve sesin ortak dilinde üretim yapan multidisipliner bir yaratıcıyım.",
      bioP1:
        "Grafik tasarım kökenim bana tipografi, kompozisyon ve baskı estetiğinde disiplin kazandırdı. UI/UX ve frontend tasarım mühendisliği bu estetiği yaşayan, dokunulabilir dijital ürünlere dönüştürmemi sağladı.",
      bioP2:
        "Müzik prodüksiyonu ve ses tasarımı ise tüm bu görsel dünyalara duygu, tempo ve atmosfer katıyor. İstanbul merkezli olarak dünyanın her yerinden yenilikçi stüdyolar, teknoloji girişimleri ve sanatçılarla çalışıyorum.",
      locationLabel: "Konum",
      locationValue: "İstanbul · Uzaktan Global",
      focusLabel: "Odak Alanı",
      focusValue: "Tasarım Sistemleri · Marka · Sonic Identity",
      workflowTitle: "Çalışma Metodolojisi",
    },
    contact: {
      eyebrow: "İletişim",
      title: "Bir Sonraki Deneyimi Birlikte Tasarlayalım",
      subtitle:
        "Yeni bir dijital ürün, marka kimliği ya da ses prodüksiyonu projeniz mi var? Kısa bir not bırakın, 24 saat içinde dönüş yapayım.",
      formTitle: "Proje Mesajı Gönder",
      nameLabel: "Adınız Soyadınız",
      namePlaceholder: "Örn. Deniz Yılmaz",
      emailLabel: "E-posta Adresiniz",
      emailPlaceholder: "deniz@studio.com",
      topicLabel: "İlgilendiğiniz Disiplin",
      topics: [
        { id: "ui-ux", label: "UI/UX & Web" },
        { id: "graphic", label: "Grafik & Marka" },
        { id: "production", label: "Ses & Prodüksiyon" },
        { id: "full", label: "Bütünsel İş Birliği" },
      ],
      messageLabel: "Proje Özeti",
      messagePlaceholder:
        "Hedefinizden, zaman çizelgenizden veya aklınızdaki fikirden kısaca bahsedin...",
      submit: "Mesajı Gönder",
      submitting: "Gönderiliyor...",
      successTitle: "Mesajınız ulaştı!",
      successBody:
        "Paylaştığınız not için teşekkürler. En geç 24 saat içinde e-posta üzerinden sizinle iletişime geçeceğim.",
      sendAnother: "Yeni Mesaj Yaz",
      directEmailLabel: "Doğrudan E-posta",
      copyEmail: "Kopyala",
      copied: "Kopyalandı",
      socialsTitle: "Platformlar & Kanallar",
    },
    footer: {
      note: "Liquid Glass tasarım dili, Next.js App Router ve Web Audio API ile özenle geliştirildi.",
      backToTop: "Yukarı çık",
      rights: "Tüm hakları saklıdır.",
    },
  },
  en: {
    brand: {
      name: "Caner Kaya",
      monogram: "CK",
      roleShort: "Design & Production",
    },
    nav: {
      projects: "Projects",
      skills: "Skills",
      about: "About",
      contact: "Contact",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      availability: "Available for select 2026 projects & collaborations",
      disciplines: ["Graphic Designer", "UI/UX Designer", "Producer"],
      headlineLead: "Where light, interface,",
      headlineAccent: "and sound converge.",
      headlineEnd: "",
      manifesto:
        "Uniting Visual Communication, Digital Product Experience, and Audio/Media Production under one cohesive aesthetic. From pixel-precise interfaces to sculptural brand identities and atmospheric soundscapes.",
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
      pillars: [
        {
          tag: "01 · Visual Communication",
          title: "Graphic & Brand Identity",
          desc: "Typographic systems, 3D packaging & exhibition design",
        },
        {
          tag: "02 · Digital Products",
          title: "UI/UX & Design Engineering",
          desc: "Design systems, micro-interactions & React/TS prototypes",
        },
        {
          tag: "03 · Sound & Media",
          title: "Music & Audio Production",
          desc: "Original scores, sonic branding & audiovisual editing",
        },
      ],
    },
    portfolio: {
      eyebrow: "Selected Works",
      title: "Multidisciplinary Portfolio",
      subtitle:
        "Digital product interfaces, brand identity systems, and original audio productions you can audition directly in the browser.",
      filters: {
        all: "All",
        "ui-ux": "UI/UX Design",
        graphic: "Graphic & Brand",
        production: "Production & Audio",
      },
      inspectCase: "View Case Study",
      audioPreviewHint: "Live Web Audio synth preview · Click anywhere on waveform to seek",
      playing: "Playing",
      paused: "Listen",
      details: "Notes",
      modal: {
        client: "Client / Context",
        role: "Role",
        year: "Year",
        challenge: "Challenge & Context",
        solution: "Creative Approach",
        process: "Design & Production Process",
        deliverables: "Deliverables",
        tools: "Tools & Stack",
        close: "Close dialog",
        listenHint: "Audition this track in real time directly from its portfolio card.",
      },
    },
    skills: {
      eyebrow: "Skills & Toolset",
      title: "Multidisciplinary Craft Stack",
      subtitle:
        "The instruments bridging visual direction, frontend precision, and sound engineering on one desk.",
      synergyTitle: "One Mind, Zero Translation Loss",
      synergyBody:
        "I build the brand identity, prototype the interactive product in code, and compose the sonic atmosphere—keeping every detail aligned.",
      synergyStats: [
        { value: "8+", label: "Years Craft" },
        { value: "45+", label: "Shipped Works" },
        { value: "3", label: "Core Disciplines" },
      ],
      liveSynthLabel: "Signal Chain Active",
    },
    about: {
      eyebrow: "About & Process",
      title: "Balancing Aesthetics, Function & Rhythm",
      subtitle:
        "I approach every project not just by how it looks, but how it feels, responds, and resonates.",
      bioHeading: "A multidisciplinary creative crafting at the intersection of visuals, interaction, and sound.",
      bioP1:
        "My foundation in graphic design instilled a deep respect for typography, spatial grids, and tactile materials. Moving into UI/UX and design engineering let me turn those principles into fluid, living software.",
      bioP2:
        "Music production and sound design complete the picture—bringing tempo, emotion, and acoustic depth to digital experiences. Based in Istanbul, collaborating globally with ambitious founders, studios, and artists.",
      locationLabel: "Location",
      locationValue: "Istanbul · Worldwide Remote",
      focusLabel: "Focus",
      focusValue: "Design Systems · Identity · Sonic Branding",
      workflowTitle: "Working Methodology",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's Craft Your Next Experience",
      subtitle:
        "Have a digital product, brand identity, or audio production project in mind? Drop a note and I will reply within 24 hours.",
      formTitle: "Send a Project Inquiry",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Email Address",
      emailPlaceholder: "alex@studio.com",
      topicLabel: "Primary Discipline",
      topics: [
        { id: "ui-ux", label: "UI/UX & Web" },
        { id: "graphic", label: "Graphic & Brand" },
        { id: "production", label: "Audio & Production" },
        { id: "full", label: "Multidisciplinary" },
      ],
      messageLabel: "Project Brief",
      messagePlaceholder:
        "Tell me briefly about your goals, timeline, or the vision you want to bring to life...",
      submit: "Send Message",
      submitting: "Sending...",
      successTitle: "Message received!",
      successBody:
        "Thanks for reaching out. I will review your brief and get back to you via email within 24 hours.",
      sendAnother: "Send Another Message",
      directEmailLabel: "Direct Email",
      copyEmail: "Copy",
      copied: "Copied",
      socialsTitle: "Platforms & Channels",
    },
    footer: {
      note: "Crafted with Liquid Glass aesthetics, Next.js App Router, and Web Audio API.",
      backToTop: "Back to top",
      rights: "All rights reserved.",
    },
  },
};
