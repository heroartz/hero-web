#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Locale {
    Tr,
    En,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Theme {
    Light,
    Dark,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Localized {
    pub tr: &'static str,
    pub en: &'static str,
}

impl Localized {
    pub const fn new(tr: &'static str, en: &'static str) -> Self {
        Self { tr, en }
    }

    pub const fn get(&self, locale: Locale) -> &'static str {
        match locale {
            Locale::Tr => self.tr,
            Locale::En => self.en,
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Discipline {
    UiUx,
    Graphic,
    Production,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum FilterCategory {
    All,
    UiUx,
    Graphic,
    Production,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct ProjectMetric {
    pub label: Localized,
    pub value: &'static str,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct ProjectProcessStep {
    pub title: Localized,
    pub description: Localized,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct YouTubeMedia {
    pub video_id: &'static str,
    pub url: &'static str,
    pub start_seconds: u32,
    pub duration_formatted: &'static str,
    pub channel: &'static str,
    pub credit_role: Localized,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ProjectMedia {
    Image {
        src: &'static str,
        live_url: &'static str,
        display_host: &'static str,
    },
    YouTube(YouTubeMedia),
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Project {
    pub id: &'static str,
    pub slug: &'static str,
    pub category: Discipline,
    pub title: Localized,
    pub subtitle: Localized,
    pub summary: Localized,
    pub year: &'static str,
    pub client: Localized,
    pub role: Localized,
    pub tools: &'static [&'static str],
    pub tags: &'static [Localized],
    pub featured: bool,
    pub challenge: Localized,
    pub solution: Localized,
    pub deliverables: &'static [Localized],
    pub metrics: &'static [ProjectMetric],
    pub process_steps: &'static [ProjectProcessStep],
    pub media: ProjectMedia,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct SkillTool {
    pub name: &'static str,
    pub level: u8,
    pub note: Localized,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct SkillGroup {
    pub id: &'static str,
    pub discipline: Discipline,
    pub code: &'static str,
    pub title: Localized,
    pub subtitle: Localized,
    pub description: Localized,
    pub tools: &'static [SkillTool],
    pub highlights: &'static [Localized],
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct MethodologyStep {
    pub number: &'static str,
    pub title: Localized,
    pub subtitle: Localized,
    pub description: Localized,
    pub disciplines: &'static [Discipline],
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SocialPlatform {
    Behance,
    Dribbble,
    SoundCloud,
    Spotify,
    LinkedIn,
    GitHub,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct SocialLink {
    pub id: SocialPlatform,
    pub name: &'static str,
    pub url: &'static str,
    pub category: Localized,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct HeroPillar {
    pub tag: &'static str,
    pub title: &'static str,
    pub desc: &'static str,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct TopicOption {
    pub id: &'static str,
    pub label: &'static str,
}

#[derive(Clone, Copy, Debug)]
pub struct Dictionary {
    pub brand_name: &'static str,
    pub brand_monogram: &'static str,
    pub brand_role_short: &'static str,

    pub nav_projects: &'static str,
    pub nav_skills: &'static str,
    pub nav_about: &'static str,
    pub nav_contact: &'static str,
    pub nav_theme_light: &'static str,
    pub nav_theme_dark: &'static str,
    pub nav_menu: &'static str,
    pub nav_close: &'static str,

    pub hero_availability: &'static str,
    pub hero_disciplines: [&'static str; 3],
    pub hero_headline_lead: &'static str,
    pub hero_headline_accent: &'static str,
    pub hero_manifesto: &'static str,
    pub hero_cta_projects: &'static str,
    pub hero_cta_contact: &'static str,
    pub hero_pillars: [HeroPillar; 3],

    pub portfolio_eyebrow: &'static str,
    pub portfolio_title: &'static str,
    pub portfolio_subtitle: &'static str,
    pub filter_all: &'static str,
    pub filter_ui_ux: &'static str,
    pub filter_graphic: &'static str,
    pub filter_production: &'static str,
    pub inspect_case: &'static str,
    pub modal_client: &'static str,
    pub modal_role: &'static str,
    pub modal_year: &'static str,
    pub modal_challenge: &'static str,
    pub modal_solution: &'static str,
    pub modal_process: &'static str,
    pub modal_deliverables: &'static str,
    pub modal_tools: &'static str,
    pub modal_close: &'static str,

    pub skills_eyebrow: &'static str,
    pub skills_title: &'static str,
    pub skills_subtitle: &'static str,
    pub skills_synergy_title: &'static str,
    pub skills_synergy_body: &'static str,
    pub skills_stat_years: &'static str,
    pub skills_stat_shipped: &'static str,
    pub skills_stat_disciplines: &'static str,
    pub skills_live_synth: &'static str,

    pub about_eyebrow: &'static str,
    pub about_title: &'static str,
    pub about_subtitle: &'static str,
    pub about_bio_heading: &'static str,
    pub about_bio_p1: &'static str,
    pub about_bio_p2: &'static str,
    pub about_location_label: &'static str,
    pub about_location_value: &'static str,
    pub about_focus_label: &'static str,
    pub about_focus_value: &'static str,
    pub about_workflow_title: &'static str,

    pub contact_eyebrow: &'static str,
    pub contact_title: &'static str,
    pub contact_subtitle: &'static str,
    pub contact_form_title: &'static str,
    pub contact_name_label: &'static str,
    pub contact_name_placeholder: &'static str,
    pub contact_email_label: &'static str,
    pub contact_email_placeholder: &'static str,
    pub contact_topic_label: &'static str,
    pub contact_topics: [TopicOption; 4],
    pub contact_message_label: &'static str,
    pub contact_message_placeholder: &'static str,
    pub contact_submit: &'static str,
    pub contact_submitting: &'static str,
    pub contact_success_title: &'static str,
    pub contact_success_body: &'static str,
    pub contact_send_another: &'static str,
    pub contact_error_fields: &'static str,
    pub contact_direct_email_label: &'static str,
    pub contact_copy_email: &'static str,
    pub contact_copied: &'static str,
    pub contact_socials_title: &'static str,

    pub footer_note: &'static str,
    pub footer_back_to_top: &'static str,
    pub footer_rights: &'static str,
}

pub const DIRECT_EMAIL: &str = "hello@canerkaya.studio";

pub const DICT_TR: Dictionary = Dictionary {
    brand_name: "Caner Kaya",
    brand_monogram: "CK",
    brand_role_short: "Tasarım & Prodüksiyon",

    nav_projects: "Projeler",
    nav_skills: "Yetenekler",
    nav_about: "Hakkımda",
    nav_contact: "İletişim",
    nav_theme_light: "Açık moda geç",
    nav_theme_dark: "Koyu moda geç",
    nav_menu: "Menü",
    nav_close: "Kapat",

    hero_availability: "2026 projeleri ve yaratıcı iş birlikleri için müsait",
    hero_disciplines: ["Grafik Tasarımcı", "UI/UX Tasarımcısı", "Prodüktör"],
    hero_headline_lead: "Işık, arayüz ve sesin",
    hero_headline_accent: "akışkan kesişimi.",
    hero_manifesto: "Görsel İletişim, Dijital Ürün Deneyimi ve Ses/Medya Prodüksiyonu disiplinlerini tek bir estetik dil altında birleştiriyorum. Piksel hassasiyetinde arayüzlerden akılda kalıcı marka kimliklerine ve atmosferik ses dünyalarına uzanan bütünsel deneyimler üretiyorum.",
    hero_cta_projects: "Projeleri İncele",
    hero_cta_contact: "İletişime Geç",
    hero_pillars: [
        HeroPillar {
            tag: "01 · Görsel İletişim",
            title: "Grafik & Marka Kimliği",
            desc: "Tipografik sistemler, görsel yönetmenlik ve dijital kompozisyon",
        },
        HeroPillar {
            tag: "02 · Dijital Ürün",
            title: "UI/UX & Tasarım Sistemleri",
            desc: "Figma tasarım sistemleri, ürün arayüzleri ve etkileşimli prototipler",
        },
        HeroPillar {
            tag: "03 · Ses & Medya",
            title: "Müzik & Ses Prodüksiyonu",
            desc: "Orijinal besteler, ses tasarımı ve miks/mastering",
        },
    ],

    portfolio_eyebrow: "Seçili İşler",
    portfolio_title: "Disiplinler Arası Portfolyo",
    portfolio_subtitle: "Dijital ürün arayüzleri, marka kimliği çalışmaları ve doğrudan tarayıcıda deneyimleyebileceğiniz orijinal ses prodüksiyonları.",
    filter_all: "Tümü",
    filter_ui_ux: "UI/UX Tasarım",
    filter_graphic: "Grafik & Marka Kimliği",
    filter_production: "Prodüksiyon & Ses",
    inspect_case: "Detayları İncele",
    modal_client: "Müşteri / Bağlam",
    modal_role: "Rol",
    modal_year: "Yıl",
    modal_challenge: "Problem & Bağlam",
    modal_solution: "Yaratıcı Yaklaşım",
    modal_process: "Tasarım & Prodüksiyon Süreci",
    modal_deliverables: "Teslimatlar",
    modal_tools: "Kullanılan Araçlar",
    modal_close: "Pencereyi kapat",

    skills_eyebrow: "Yetenekler & Araç Seti",
    skills_title: "Çok Disiplinli Üretim Ekosistemi",
    skills_subtitle: "Görsel estetik, arayüz hassasiyeti ve ses prodüksiyonunu aynı çalışma masasında buluşturan araçlar.",
    skills_synergy_title: "Tek Çatı, Sıfır Kopukluk",
    skills_synergy_body: "Bir markanın görsel kimliğini kurarken aynı anda dijital arayüzünü tasarlıyor ve ses atmosferini besteliyorum.",
    skills_stat_years: "Yıl Deneyim",
    skills_stat_shipped: "Tamamlanan Proje",
    skills_stat_disciplines: "Ana Disiplin",
    skills_live_synth: "Sinyal Zinciri Aktif",

    about_eyebrow: "Hakkımda & Süreç",
    about_title: "Estetik, İşlev ve Ritmin Dengesi",
    about_subtitle: "Her projeye yalnızca nasıl göründüğüyle değil; nasıl hissettirdiği, hareket ettiği ve duyulduğuyla yaklaşırım.",
    about_bio_heading: "Tasarım ve sesin ortak dilinde üretim yapan multidisipliner bir yaratıcıyım.",
    about_bio_p1: "Grafik tasarım kökenim bana tipografi, kompozisyon ve görsel yönetmenlikte disiplin kazandırdı. UI/UX tasarımı ise bu estetiği yaşayan, akıcı dijital ürün deneyimlerine dönüştürmemi sağladı.",
    about_bio_p2: "Müzik prodüksiyonu ve ses tasarımı tüm bu görsel dünyalara duygu, tempo ve atmosfer katıyor. İstanbul merkezli olarak dünyanın her yerinden yenilikçi stüdyolar, teknoloji girişimleri ve sanatçılarla çalışıyorum.",
    about_location_label: "Konum",
    about_location_value: "İstanbul · Uzaktan Global",
    about_focus_label: "Odak Alanı",
    about_focus_value: "Tasarım Sistemleri · Marka · Ses Prodüksiyonu",
    about_workflow_title: "Çalışma Metodolojisi",

    contact_eyebrow: "İletişim",
    contact_title: "Bir Sonraki Deneyimi Birlikte Tasarlayalım",
    contact_subtitle: "Yeni bir dijital ürün, marka kimliği ya da ses prodüksiyonu projeniz mi var? Kısa bir not bırakın, 24 saat içinde dönüş yapayım.",
    contact_form_title: "Proje Mesajı Gönder",
    contact_name_label: "Adınız Soyadınız",
    contact_name_placeholder: "Örn. Deniz Yılmaz",
    contact_email_label: "E-posta Adresiniz",
    contact_email_placeholder: "deniz@studio.com",
    contact_topic_label: "İlgilendiğiniz Disiplin",
    contact_topics: [
        TopicOption { id: "ui-ux", label: "UI/UX & Web" },
        TopicOption { id: "graphic", label: "Grafik & Marka" },
        TopicOption { id: "production", label: "Ses & Prodüksiyon" },
        TopicOption { id: "full", label: "Bütünsel İş Birliği" },
    ],
    contact_message_label: "Proje Özeti",
    contact_message_placeholder: "Hedefinizden, zaman çizelgenizden veya aklınızdaki fikirden kısaca bahsedin...",
    contact_submit: "Mesajı Gönder",
    contact_submitting: "Gönderiliyor...",
    contact_success_title: "Mesajınız ulaştı!",
    contact_success_body: "Paylaştığınız not için teşekkürler. En geç 24 saat içinde e-posta üzerinden sizinle iletişime geçeceğim.",
    contact_send_another: "Yeni Mesaj Yaz",
    contact_error_fields: "Lütfen tüm alanları geçerli şekilde doldurun.",
    contact_direct_email_label: "Doğrudan E-posta",
    contact_copy_email: "Kopyala",
    contact_copied: "Kopyalandı",
    contact_socials_title: "Platformlar & Kanallar",

    footer_note: "Rust, Leptos ve WebAssembly ile özenle geliştirildi.",
    footer_back_to_top: "Yukarı çık",
    footer_rights: "Tüm hakları saklıdır.",
};

pub const DICT_EN: Dictionary = Dictionary {
    brand_name: "Caner Kaya",
    brand_monogram: "CK",
    brand_role_short: "Design & Production",

    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_about: "About",
    nav_contact: "Contact",
    nav_theme_light: "Switch to light mode",
    nav_theme_dark: "Switch to dark mode",
    nav_menu: "Menu",
    nav_close: "Close",

    hero_availability: "Available for select 2026 projects & collaborations",
    hero_disciplines: ["Graphic Designer", "UI/UX Designer", "Producer"],
    hero_headline_lead: "Where light, interface,",
    hero_headline_accent: "and sound converge.",
    hero_manifesto: "Uniting Visual Communication, Digital Product Experience, and Audio/Media Production under one cohesive aesthetic. From pixel-precise interfaces to sculptural brand identities and atmospheric soundscapes.",
    hero_cta_projects: "Explore Projects",
    hero_cta_contact: "Get in Touch",
    hero_pillars: [
        HeroPillar {
            tag: "01 · Visual Communication",
            title: "Graphic & Brand Identity",
            desc: "Typographic systems, art direction & digital composition",
        },
        HeroPillar {
            tag: "02 · Digital Products",
            title: "UI/UX & Design Systems",
            desc: "Figma design systems, product interfaces & interactive prototypes",
        },
        HeroPillar {
            tag: "03 · Sound & Media",
            title: "Music & Audio Production",
            desc: "Original scores, sound design & mixing/mastering",
        },
    ],

    portfolio_eyebrow: "Selected Works",
    portfolio_title: "Multidisciplinary Portfolio",
    portfolio_subtitle: "Digital product interfaces, visual identity work, and original audio productions you can experience directly in the browser.",
    filter_all: "All",
    filter_ui_ux: "UI/UX Design",
    filter_graphic: "Graphic & Brand",
    filter_production: "Production & Audio",
    inspect_case: "View Case Study",
    modal_client: "Client / Context",
    modal_role: "Role",
    modal_year: "Year",
    modal_challenge: "Challenge & Context",
    modal_solution: "Creative Approach",
    modal_process: "Design & Production Process",
    modal_deliverables: "Deliverables",
    modal_tools: "Tools & Stack",
    modal_close: "Close dialog",

    skills_eyebrow: "Skills & Toolset",
    skills_title: "Multidisciplinary Craft Stack",
    skills_subtitle: "The instruments bridging visual direction, interface precision, and music production on one desk.",
    skills_synergy_title: "One Mind, Zero Translation Loss",
    skills_synergy_body: "I craft the visual identity, design the interactive product in Figma, and compose the sonic atmosphere—keeping every detail aligned.",
    skills_stat_years: "Years Craft",
    skills_stat_shipped: "Shipped Works",
    skills_stat_disciplines: "Core Disciplines",
    skills_live_synth: "Signal Chain Active",

    about_eyebrow: "About & Process",
    about_title: "Balancing Aesthetics, Function & Rhythm",
    about_subtitle: "I approach every project not just by how it looks, but how it feels, responds, and resonates.",
    about_bio_heading: "A multidisciplinary creative crafting at the intersection of visuals, interaction, and sound.",
    about_bio_p1: "My foundation in graphic design instilled a deep respect for typography, spatial grids, and visual craft. Moving into UI/UX design let me turn those principles into fluid, intuitive digital products.",
    about_bio_p2: "Music production and sound design complete the picture—bringing tempo, emotion, and acoustic depth to digital experiences. Based in Istanbul, collaborating globally with ambitious founders, studios, and artists.",
    about_location_label: "Location",
    about_location_value: "Istanbul · Worldwide Remote",
    about_focus_label: "Focus",
    about_focus_value: "Design Systems · Identity · Audio Production",
    about_workflow_title: "Working Methodology",

    contact_eyebrow: "Contact",
    contact_title: "Let's Craft Your Next Experience",
    contact_subtitle: "Have a digital product, brand identity, or audio production project in mind? Drop a note and I will reply within 24 hours.",
    contact_form_title: "Send a Project Inquiry",
    contact_name_label: "Full Name",
    contact_name_placeholder: "e.g. Alex Morgan",
    contact_email_label: "Email Address",
    contact_email_placeholder: "alex@studio.com",
    contact_topic_label: "Primary Discipline",
    contact_topics: [
        TopicOption { id: "ui-ux", label: "UI/UX & Web" },
        TopicOption { id: "graphic", label: "Graphic & Brand" },
        TopicOption { id: "production", label: "Audio & Production" },
        TopicOption { id: "full", label: "Multidisciplinary" },
    ],
    contact_message_label: "Project Brief",
    contact_message_placeholder: "Tell me briefly about your goals, timeline, or the vision you want to bring to life...",
    contact_submit: "Send Message",
    contact_submitting: "Sending...",
    contact_success_title: "Message received!",
    contact_success_body: "Thanks for reaching out. I will review your brief and get back to you via email within 24 hours.",
    contact_send_another: "Send Another Message",
    contact_error_fields: "Please fill in all fields with valid details.",
    contact_direct_email_label: "Direct Email",
    contact_copy_email: "Copy",
    contact_copied: "Copied",
    contact_socials_title: "Platforms & Channels",

    footer_note: "Crafted with Rust, Leptos & WebAssembly.",
    footer_back_to_top: "Back to top",
    footer_rights: "All rights reserved.",
};

pub const fn dictionary(locale: Locale) -> &'static Dictionary {
    match locale {
        Locale::Tr => &DICT_TR,
        Locale::En => &DICT_EN,
    }
}

pub const PROJECTS: &[Project] = &[
    Project {
        id: "nodesty",
        slug: "nodesty-web-ui-ux",
        category: Discipline::UiUx,
        title: Localized::new(
            "Nodesty — Web Arayüzü & Ürün Tasarımı",
            "Nodesty — Web Interface & Product Design",
        ),
        subtitle: Localized::new(
            "Modern karanlık tema estetiği, sade bilgi mimarisi ve Figma tasarım sistemi",
            "Modern dark-theme aesthetic, clear information architecture & Figma design system",
        ),
        summary: Localized::new(
            "Nodesty web platformu için Figma üzerinde baştan sona kurgulanan kullanıcı deneyimi, arayüz tasarımı ve ölçeklenebilir bileşen sistemi.",
            "End-to-end user experience, interface design, and scalable component system crafted in Figma for the Nodesty web platform.",
        ),
        year: "2026",
        client: Localized::new("Nodesty", "Nodesty"),
        role: Localized::new("UI/UX Tasarımcısı", "UI/UX Designer"),
        tools: &["Figma"],
        tags: &[
            Localized::new("UI/UX Tasarım", "UI/UX Design"),
            Localized::new("Web Arayüzü", "Web Interface"),
            Localized::new("Tasarım Sistemi", "Design System"),
        ],
        featured: true,
        challenge: Localized::new(
            "Çok sayıda sayfa ve akışı barındıran bir dijital platformda görsel karmaşayı azaltıp kullanıcıların aradıklarına zahmetsizce ulaşabileceği, tutarlı ve güven veren bir arayüz dili oluşturmak.",
            "Reducing visual clutter across a multi-page digital platform to establish a cohesive, trustworthy interface language where visitors can navigate effortlessly.",
        ),
        solution: Localized::new(
            "Net tipografik hiyerarşi, dengeli boşluk kullanımı, yüksek kontrastlı karanlık tema ve Figma değişkenleriyle yönetilen modüler bir tasarım sistemi kurgulandı.",
            "Designed a crisp typographic hierarchy, balanced spacing, a high-contrast dark theme, and a modular design system powered by Figma variables.",
        ),
        deliverables: &[
            Localized::new("Uçtan Uca Web UI/UX Tasarımı", "End-to-End Web UI/UX Design"),
            Localized::new(
                "Figma Bileşen Kütüphanesi & Stil Rehberi",
                "Figma Component Library & Style Guide",
            ),
            Localized::new(
                "Masaüstü & Mobil Duyarlı Ekran Akışları",
                "Responsive Desktop & Mobile Flows",
            ),
        ],
        metrics: &[
            ProjectMetric {
                label: Localized::new("Tasarım Aracı", "Design Tool"),
                value: "Figma",
            },
            ProjectMetric {
                label: Localized::new("Görsel Dil", "Visual Mode"),
                value: "Dark UI",
            },
            ProjectMetric {
                label: Localized::new("Yayın Durumu", "Status"),
                value: "Live",
            },
        ],
        process_steps: &[
            ProjectProcessStep {
                title: Localized::new(
                    "Bilgi Mimarisi & Wireframe",
                    "Information Architecture & Wireframing",
                ),
                description: Localized::new(
                    "Sayfa hiyerarşisi ve kullanıcı yolculukları sadeleştirilerek ana aksiyonların ilk bakışta öne çıkması sağlandı.",
                    "Simplified page hierarchy and user journeys so primary actions stand out immediately at a glance.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new(
                    "Görsel Dil & Figma Tasarım Sistemi",
                    "Visual Direction & Figma Design System",
                ),
                description: Localized::new(
                    "Tipografi skalası, renk token'ları, kart düzenleri ve etkileşim durumları Figma üzerinde yeniden kullanılabilir bileşenler hâline getirildi.",
                    "Built reusable Figma components covering typography scales, color tokens, card layouts, and interactive states.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new(
                    "Duyarlı Ekranlar & Teslimat",
                    "Responsive Screens & Handoff",
                ),
                description: Localized::new(
                    "Masaüstü ve mobil kırılım noktaları için tüm ekranlar detaylandırılarak geliştirmeye hazır şekilde teslim edildi.",
                    "Refined layouts across desktop and mobile breakpoints and delivered clean specs for implementation.",
                ),
            },
        ],
        media: ProjectMedia::Image {
            src: "/images/nodesty-preview.png",
            live_url: "https://nodesty.com",
            display_host: "nodesty.com",
        },
    },
    Project {
        id: "mineplex-whats-new",
        slug: "mineplex-whats-new-soundtrack",
        category: Discipline::Production,
        title: Localized::new(
            "What's New in Mineplex? — Orijinal Müzik & Ses Prodüksiyonu",
            "What's New in Mineplex? — Original Music & Audio Production",
        ),
        subtitle: Localized::new(
            "Mineplex Games resmi duyuru videosu için özgün beste ve miksaj",
            "Original score & audio production for Mineplex Games' official reveal",
        ),
        summary: Localized::new(
            "Mineplex'in yeni dönemini, Clans, Ranks, Progression ve Communities güncellemelerini tanıtan resmi 'What's New in Mineplex?' videosu için bestelenip prodüksiyonu üstlenilen özgün müzik çalışması.",
            "Original soundtrack composed and produced for Mineplex Games' official 'What's New in Mineplex?' video—scoring the network's new era across Clans, Ranks, Progression, and Communities.",
        ),
        year: "2026",
        client: Localized::new("Mineplex Games", "Mineplex Games"),
        role: Localized::new(
            "Besteci & Müzik Prodüktörü (Music by Hero)",
            "Composer & Music Producer (Music by Hero)",
        ),
        tools: &["FL Studio"],
        tags: &[
            Localized::new("Orijinal Müzik", "Original Score"),
            Localized::new("Oyun & Medya Sesi", "Game & Media Audio"),
            Localized::new("Miks & Mastering", "Mix & Master"),
        ],
        featured: true,
        challenge: Localized::new(
            "7 dakikayı aşan kapsamlı bir anlatıcı (voiceover) ve oyun içi tanıtım videosunda izleyici enerjisini baştan sona canlı tutarken konuşma frekanslarıyla çakışmayan, Mineplex'in yeni dönem ruhunu yansıtan akıcı bir müzik dili kurmak.",
            "Maintaining energy across a 7+ minute narrated reveal and gameplay showcase while leaving clean vocal headroom and defining a fresh sonic identity for Mineplex's next chapter.",
        ),
        solution: Localized::new(
            "Anlatımın temposuna ve bölüm geçişlerine (Clans, Ranks, Progression, Communities) göre dinamik olarak nefes alan çok katmanlı aranjman, temiz orta-frekans miks dengesi ve yayın standardında mastering ile kurguya birebir oturan bir prodüksiyon üretildi.",
            "Built a dynamic multi-section arrangement tailored to segment transitions (Clans, Ranks, Progression, Communities), mixed with disciplined midrange clarity for voiceover and finished with a broadcast-ready master.",
        ),
        deliverables: &[
            Localized::new(
                "Resmi Duyuru Videosu Orijinal Müziği (07:41)",
                "Official Reveal Video Original Score (07:41)",
            ),
            Localized::new(
                "Voiceover Uyumlu Miks & Yayın Masterı",
                "Voiceover-Safe Mix & Broadcast Master",
            ),
            Localized::new(
                "Bölüm Geçişlerine Uyarlı Dinamik Aranjman",
                "Section-Synced Dynamic Arrangement",
            ),
        ],
        metrics: &[
            ProjectMetric {
                label: Localized::new("Video Süresi", "Runtime"),
                value: "07:41",
            },
            ProjectMetric {
                label: Localized::new("Kredi", "Credit"),
                value: "Music",
            },
            ProjectMetric {
                label: Localized::new("Platform", "Platform"),
                value: "YouTube",
            },
        ],
        process_steps: &[
            ProjectProcessStep {
                title: Localized::new(
                    "Kurgu & Anlatım Temposu Analizi",
                    "Edit & Narrative Pacing Analysis",
                ),
                description: Localized::new(
                    "Video akışı ve duyuru başlıkları haritalanarak yükseliş, geçiş ve nefes alma noktaları zaman çizelgesine göre planlandı.",
                    "Mapped the video structure and reveal chapters to align harmonic lifts, transitions, and breathing room with the edit.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new(
                    "Beste, Armoni & Ses Paleti",
                    "Composition, Harmony & Sonic Palette",
                ),
                description: Localized::new(
                    "Mineplex topluluğuna tanıdık sıcaklıkta, aynı zamanda modern ve enerjik bir atmosfer sunan synth ve ritmik katmanlar bestelendi.",
                    "Composed modern, upbeat synth and rhythmic layers balancing community nostalgia with a crisp, forward-looking tone.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new(
                    "Anlatıcı Odaklı Miks & Mastering",
                    "Voiceover-Safe Mixing & Mastering",
                ),
                description: Localized::new(
                    "Konuşma netliğini öne çıkaran frekans dengelemesi ve YouTube ses yüksekliği (LUFS) hedeflerine uygun son mastering tamamlandı.",
                    "Sculpted vocal-pocket EQ balance so narration stays effortless to follow, finalized to YouTube loudness standards.",
                ),
            },
        ],
        media: ProjectMedia::YouTube(YouTubeMedia {
            video_id: "vLPadeEIoPA",
            url: "https://www.youtube.com/watch?v=vLPadeEIoPA&t=3s",
            start_seconds: 3,
            duration_formatted: "07:41",
            channel: "Mineplex Games",
            credit_role: Localized::new(
                "Müzik Prodüksiyonu: Hero · Mineplex Games Resmi Kanalı",
                "Music by Hero · Mineplex Games Official Channel",
            ),
        }),
    },
];

pub const SKILL_GROUPS: &[SkillGroup] = &[
    SkillGroup {
        id: "ui-ux",
        discipline: Discipline::UiUx,
        code: "01 / UI·UX",
        title: Localized::new("UI/UX & Dijital Ürün", "UI/UX & Digital Product"),
        subtitle: Localized::new(
            "Etkileşim Mimarisi · Tasarım Sistemleri · Prototipleme",
            "Interaction Architecture · Design Systems · Prototyping",
        ),
        description: Localized::new(
            "Araştırmadan piksel hassasiyetinde üretime hazır arayüzlere kadar yüksek etkileşimli web ve mobil ürün deneyimleri ile ölçeklenebilir tasarım sistemleri kurguluyorum.",
            "Designing high-craft web and mobile product experiences—from user flows to pixel-precise, scalable design systems in Figma.",
        ),
        tools: &[SkillTool {
            name: "Figma",
            level: 95,
            note: Localized::new(
                "Arayüz Tasarımı, Tasarım Sistemleri & Prototipleme",
                "Interface Design, Design Systems & Prototyping",
            ),
        }],
        highlights: &[
            Localized::new("Modüler Tasarım Sistemleri", "Modular Design Systems"),
            Localized::new("Kullanıcı Deneyimi (UX)", "User Experience (UX)"),
            Localized::new("Etkileşimli Prototipleme", "Interactive Prototyping"),
        ],
    },
    SkillGroup {
        id: "graphic",
        discipline: Discipline::Graphic,
        code: "02 / VISUAL",
        title: Localized::new("Grafik & Görsel Yönetmenlik", "Graphic & Art Direction"),
        subtitle: Localized::new(
            "Marka Kimliği · Tipografi · Görsel Yönetmenlik",
            "Brand Identity · Typography · Visual Direction",
        ),
        description: Localized::new(
            "Markalar için akılda kalıcı kimlik sistemleri, editoryal düzenler, afişler ve güçlü görsel dünyalar kurguluyorum.",
            "Crafting memorable visual identities, editorial layouts, campaign visuals, and cohesive brand direction.",
        ),
        tools: &[
            SkillTool {
                name: "Figma",
                level: 100,
                note: Localized::new(
                    "Görsel Sistemler, Sosyal Medya & Dijital Kompozisyon",
                    "Visual Systems, Social Assets & Digital Layouts",
                ),
            },
            SkillTool {
                name: "Photoshop",
                level: 100,
                note: Localized::new(
                    "Fotoğraf Manipülasyonu, Key Visual & Post-Prodüksiyon",
                    "Photo Manipulation, Key Visuals & Post-Production",
                ),
            },
        ],
        highlights: &[
            Localized::new("Marka Kimliği", "Brand Identity"),
            Localized::new("Görsel Yönetmenlik", "Art Direction"),
            Localized::new("Tipografi & Kompozisyon", "Typography & Composition"),
        ],
    },
    SkillGroup {
        id: "production",
        discipline: Discipline::Production,
        code: "03 / AUDIO",
        title: Localized::new("Prodüksiyon & Ses Tasarımı", "Production & Sound Design"),
        subtitle: Localized::new(
            "Müzik Prodüksiyonu · Ses Tasarımı · Miks & Mastering",
            "Music Production · Sound Design · Mix & Master",
        ),
        description: Localized::new(
            "Orijinal bestelerden oyun ve dijital medya projeleri için atmosferik ses tasarımlarına kadar prodüksiyon, aranjman ve miksaj süreçlerini üstleniyorum.",
            "Producing original scores, arrangements, sound design, and polished mixes tailored for games, brands, and digital media.",
        ),
        tools: &[SkillTool {
            name: "FL Studio",
            level: 90,
            note: Localized::new(
                "Beste, Aranjman, Ses Tasarımı & Miks/Mastering",
                "Composition, Arrangement, Sound Design & Mix/Master",
            ),
        }],
        highlights: &[
            Localized::new("Orijinal Beste & Aranjman", "Original Scores & Arrangement"),
            Localized::new("Ses Tasarımı", "Sound Design"),
            Localized::new("Miks & Mastering", "Mix & Mastering"),
        ],
    },
];

pub const METHODOLOGY_STEPS: &[MethodologyStep] = &[
    MethodologyStep {
        number: "01",
        title: Localized::new("Keşif & Konsept", "Discovery & Concept"),
        subtitle: Localized::new("Anlamı ve duyguyu netleştirme", "Clarifying intent and emotion"),
        description: Localized::new(
            "Projenin hedef kitlesini, marka sesini ve teknik sınırlarını derinlemesine analiz ederek görsel ve işitsel yönü tek bir yaratıcı eksende toplarım.",
            "Analyzing audience behavior, brand voice, and technical scope to align visual and sonic direction around one clear creative thesis.",
        ),
        disciplines: &[Discipline::UiUx, Discipline::Graphic, Discipline::Production],
    },
    MethodologyStep {
        number: "02",
        title: Localized::new("Görsel & Sistem Mimarisi", "Visual & System Architecture"),
        subtitle: Localized::new("Tipografi, ışık ve bileşen düzeni", "Typography, light, and components"),
        description: Localized::new(
            "Güçlü bir ızgara sistemi, rafine renk paleti ve ölçeklenebilir arayüz bileşenleriyle hem estetik hem sürdürülebilir tasarım dilini kurarım.",
            "Building enduring design languages with disciplined grids, optical material hierarchy, and scalable interface components.",
        ),
        disciplines: &[Discipline::Graphic, Discipline::UiUx],
    },
    MethodologyStep {
        number: "03",
        title: Localized::new("Hareket & Ses Katmanı", "Motion & Sonic Layer"),
        subtitle: Localized::new("Ürüne ritim ve derinlik kazandırma", "Giving experiences rhythm and depth"),
        description: Localized::new(
            "Akıcı etkileşim prototipleri ve atmosferi tamamlayan özgün ses tasarımıyla dijital deneyimi canlandırırım.",
            "Bringing static work alive through fluid interactive prototypes and bespoke soundscapes.",
        ),
        disciplines: &[Discipline::UiUx, Discipline::Production],
    },
    MethodologyStep {
        number: "04",
        title: Localized::new("Rafine Teslimat", "Refined Delivery"),
        subtitle: Localized::new("Üretime hazır mükemmeliyet", "Production-ready precision"),
        description: Localized::new(
            "Düzenli Figma tasarım sistemleri, baskıya ve dijitale hazır grafik dosyaları veya mastering'i tamamlanmış ses stem'leriyle eksiksiz teslimat sağlarım.",
            "Delivering organized Figma design systems, production-ready artwork, or mastered 24-bit audio stems built to perform in the real world.",
        ),
        disciplines: &[Discipline::UiUx, Discipline::Graphic, Discipline::Production],
    },
];

pub const SOCIAL_LINKS: &[SocialLink] = &[
    SocialLink {
        id: SocialPlatform::Behance,
        name: "Behance",
        url: "https://behance.net",
        category: Localized::new("Görsel & Marka", "Brand & Visual"),
    },
    SocialLink {
        id: SocialPlatform::Dribbble,
        name: "Dribbble",
        url: "https://dribbble.com",
        category: Localized::new("UI/UX & Hareket", "UI/UX & Motion"),
    },
    SocialLink {
        id: SocialPlatform::SoundCloud,
        name: "SoundCloud",
        url: "https://soundcloud.com",
        category: Localized::new("Demolar & Setler", "Demos & Sets"),
    },
    SocialLink {
        id: SocialPlatform::Spotify,
        name: "Spotify",
        url: "https://open.spotify.com",
        category: Localized::new("Yayınlanan Parçalar", "Released Tracks"),
    },
    SocialLink {
        id: SocialPlatform::LinkedIn,
        name: "LinkedIn",
        url: "https://linkedin.com",
        category: Localized::new("Profesyonel Ağ", "Professional Network"),
    },
    SocialLink {
        id: SocialPlatform::GitHub,
        name: "GitHub",
        url: "https://github.com/heroartz",
        category: Localized::new("Projeler & Kod", "Projects & Code"),
    },
];
