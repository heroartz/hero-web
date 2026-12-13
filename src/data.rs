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
pub struct ProjectProcessStep {
    pub title: Localized,
    pub description: Localized,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct YouTubeMedia {
    pub video_id: &'static str,
    pub url: &'static str,
    pub start_seconds: u32,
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
    pub summary: Localized,
    pub year: &'static str,
    pub client: Localized,
    pub role: Localized,
    pub tools: &'static [&'static str],
    pub challenge: Localized,
    pub solution: Localized,
    pub deliverables: &'static [Localized],
    pub process_steps: &'static [ProjectProcessStep],
    pub media: ProjectMedia,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct DisciplineItem {
    pub title: Localized,
    pub description: Localized,
    pub tools: &'static [&'static str],
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct WorkingPrinciple {
    pub title: Localized,
    pub description: Localized,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct SocialLink {
    pub name: &'static str,
    pub url: &'static str,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct TopicOption {
    pub id: &'static str,
    pub label: &'static str,
}

#[derive(Clone, Copy, Debug)]
pub struct Dictionary {
    pub brand_name: &'static str,

    pub nav_projects: &'static str,
    pub nav_skills: &'static str,
    pub nav_about: &'static str,
    pub nav_contact: &'static str,
    pub nav_theme_light: &'static str,
    pub nav_theme_dark: &'static str,
    pub nav_menu: &'static str,
    pub nav_close: &'static str,

    pub hero_headline: &'static str,
    pub hero_subtitle: &'static str,
    pub hero_cta_projects: &'static str,
    pub hero_cta_contact: &'static str,

    pub portfolio_title: &'static str,
    pub filter_all: &'static str,
    pub filter_ui_ux: &'static str,
    pub filter_graphic: &'static str,
    pub filter_production: &'static str,
    pub modal_back: &'static str,
    pub modal_client: &'static str,
    pub modal_role: &'static str,
    pub modal_year: &'static str,
    pub modal_tools: &'static str,
    pub modal_context: &'static str,
    pub modal_approach: &'static str,
    pub modal_process: &'static str,
    pub modal_deliverables: &'static str,
    pub modal_close: &'static str,
    pub modal_visit_site: &'static str,
    pub modal_watch_youtube: &'static str,
    pub modal_next_project: &'static str,

    pub skills_title: &'static str,
    pub skills_tools_heading: &'static str,

    pub about_title: &'static str,
    pub about_bio_p1: &'static str,
    pub about_bio_p2: &'static str,
    pub about_location_label: &'static str,
    pub about_location_value: &'static str,
    pub about_focus_label: &'static str,
    pub about_focus_value: &'static str,
    pub about_approach_title: &'static str,

    pub contact_title: &'static str,
    pub contact_subtitle: &'static str,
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
    pub contact_copy: &'static str,
    pub contact_copied: &'static str,
    pub contact_links_title: &'static str,

    pub footer_back_to_top: &'static str,
}

pub const DIRECT_EMAIL: &str = "hello@canerkaya.studio";

pub const DICT_TR: Dictionary = Dictionary {
    brand_name: "Caner Kaya",

    nav_projects: "Projeler",
    nav_skills: "Uzmanlık",
    nav_about: "Hakkımda",
    nav_contact: "İletişim",
    nav_theme_light: "Açık tema",
    nav_theme_dark: "Koyu tema",
    nav_menu: "Menü",
    nav_close: "Kapat",

    hero_headline: "Arayüz tasarımı, grafik ve ses prodüksiyonu.",
    hero_subtitle: "İstanbul merkezli bağımsız UI/UX tasarımcısı, grafik tasarımcı ve müzik prodüktörü.",
    hero_cta_projects: "Projeler",
    hero_cta_contact: "İletişim",

    portfolio_title: "Projeler",
    filter_all: "Tümü",
    filter_ui_ux: "UI/UX",
    filter_graphic: "Grafik",
    filter_production: "Ses Prodüksiyonu",
    modal_back: "Projeler",
    modal_client: "Müşteri",
    modal_role: "Rol",
    modal_year: "Yıl",
    modal_tools: "Araç",
    modal_context: "Bağlam",
    modal_approach: "Yaklaşım",
    modal_process: "Süreç",
    modal_deliverables: "Kapsam",
    modal_close: "Kapat",
    modal_visit_site: "Siteyi aç",
    modal_watch_youtube: "YouTube'da izle",
    modal_next_project: "Sonraki proje",

    skills_title: "Uzmanlık & Araçlar",
    skills_tools_heading: "Kullandığım araçlar",

    about_title: "Hakkımda",
    about_bio_p1: "Grafik tasarım ve arayüz tasarımı üzerine çalışıyor; dijital ürünler, marka görselleri ve oyun/medya projeleri için müzik üretiyorum.",
    about_bio_p2: "Gereksiz süsten uzak, net hiyerarşiye ve temiz uygulama detaylarına odaklanan bir çalışma biçimini tercih ediyorum. İstanbul merkezli olarak uzaktan çalışıyorum.",
    about_location_label: "Konum",
    about_location_value: "İstanbul, TR",
    about_focus_label: "Alanlar",
    about_focus_value: "UI/UX, Grafik Tasarım, Ses Prodüksiyonu",
    about_approach_title: "Çalışma şekli",

    contact_title: "İletişim",
    contact_subtitle: "Bir proje ya da iş birliği için doğrudan yazabilirsiniz.",
    contact_name_label: "İsim",
    contact_name_placeholder: "Adınız",
    contact_email_label: "E-posta",
    contact_email_placeholder: "ornek@domain.com",
    contact_topic_label: "Konu",
    contact_topics: [
        TopicOption { id: "ui-ux", label: "UI/UX" },
        TopicOption { id: "graphic", label: "Grafik" },
        TopicOption { id: "production", label: "Ses" },
        TopicOption { id: "other", label: "Diğer" },
    ],
    contact_message_label: "Mesaj",
    contact_message_placeholder: "Proje hakkında kısa bir özet...",
    contact_submit: "Mesajı Gönder",
    contact_submitting: "Gönderiliyor",
    contact_success_title: "Gönderildi",
    contact_success_body: "Mesajınız alındı, en kısa sürede dönüş yapacağım.",
    contact_send_another: "Yeni mesaj",
    contact_error_fields: "Tüm alanları doldurun",
    contact_copy: "Kopyala",
    contact_copied: "Kopyalandı",
    contact_links_title: "Bağlantılar",

    footer_back_to_top: "Yukarı",
};

pub const DICT_EN: Dictionary = Dictionary {
    brand_name: "Caner Kaya",

    nav_projects: "Work",
    nav_skills: "Practice",
    nav_about: "About",
    nav_contact: "Contact",
    nav_theme_light: "Light theme",
    nav_theme_dark: "Dark theme",
    nav_menu: "Menu",
    nav_close: "Close",

    hero_headline: "Interface design, graphics, and music production.",
    hero_subtitle: "Independent UI/UX designer, graphic designer, and music producer based in Istanbul.",
    hero_cta_projects: "View Work",
    hero_cta_contact: "Get in Touch",

    portfolio_title: "Work",
    filter_all: "All",
    filter_ui_ux: "UI/UX",
    filter_graphic: "Graphic",
    filter_production: "Audio Production",
    modal_back: "Work",
    modal_client: "Client",
    modal_role: "Role",
    modal_year: "Year",
    modal_tools: "Tool",
    modal_context: "Context",
    modal_approach: "Approach",
    modal_process: "Process",
    modal_deliverables: "Scope",
    modal_close: "Close",
    modal_visit_site: "Visit site",
    modal_watch_youtube: "Watch on YouTube",
    modal_next_project: "Next project",

    skills_title: "Practice & Tools",
    skills_tools_heading: "Tools",

    about_title: "About",
    about_bio_p1: "I design digital interfaces and visual assets, and compose music for games and digital media.",
    about_bio_p2: "I favor clear structure, restrained typography, and clean execution over unnecessary decoration. Based in Istanbul and working remotely.",
    about_location_label: "Location",
    about_location_value: "Istanbul, TR",
    about_focus_label: "Focus",
    about_focus_value: "UI/UX, Graphic Design, Audio Production",
    about_approach_title: "How I work",

    contact_title: "Contact",
    contact_subtitle: "Write directly if you have a project or collaboration in mind.",
    contact_name_label: "Name",
    contact_name_placeholder: "Your name",
    contact_email_label: "Email",
    contact_email_placeholder: "you@domain.com",
    contact_topic_label: "Topic",
    contact_topics: [
        TopicOption { id: "ui-ux", label: "UI/UX" },
        TopicOption { id: "graphic", label: "Graphic" },
        TopicOption { id: "production", label: "Audio" },
        TopicOption { id: "other", label: "Other" },
    ],
    contact_message_label: "Message",
    contact_message_placeholder: "Brief note about your project...",
    contact_submit: "Send Message",
    contact_submitting: "Sending",
    contact_success_title: "Sent",
    contact_success_body: "Thanks for reaching out. I will reply shortly.",
    contact_send_another: "New message",
    contact_error_fields: "Please fill all fields",
    contact_copy: "Copy",
    contact_copied: "Copied",
    contact_links_title: "Links",

    footer_back_to_top: "Top",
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
        slug: "nodesty",
        category: Discipline::UiUx,
        title: Localized::new("Nodesty", "Nodesty"),
        summary: Localized::new(
            "Nodesty web sitesi için Figma üzerinde hazırlanan arayüz tasarımı ve bileşen sistemi.",
            "Web interface design and Figma component library created for Nodesty.",
        ),
        year: "2026",
        client: Localized::new("Nodesty", "Nodesty"),
        role: Localized::new("UI/UX Tasarımcısı", "UI/UX Designer"),
        tools: &["Figma"],
        challenge: Localized::new(
            "Birden fazla sayfa ve ürün grubunu barındıran bir web sitesinde kalabalık yaratmadan net bir gezinme ve sayfa düzeni kurmak.",
            "Structuring a multi-page product site with clear navigation and hierarchy without visual noise.",
        ),
        solution: Localized::new(
            "Karanlık tema üzerinde yüksek okunabilirlik sağlayan sade tipografi, düzenli boşluklar ve Figma değişkenleriyle yönetilen ortak bileşenler tasarlandı.",
            "Built a dark-mode visual system focused on legibility, consistent spacing, and reusable Figma components.",
        ),
        deliverables: &[
            Localized::new("Web arayüz tasarımı", "Web interface design"),
            Localized::new("Figma bileşen kütüphanesi", "Figma component library"),
            Localized::new("Masaüstü ve mobil ekranlar", "Desktop and mobile layouts"),
        ],
        process_steps: &[
            ProjectProcessStep {
                title: Localized::new("Sayfa düzeni", "Layout & hierarchy"),
                description: Localized::new(
                    "Ana sayfa ve alt sayfa akışları kullanıcıların içeriğe hızlı ulaşacağı şekilde sadeleştirildi.",
                    "Simplified page structure and navigation flows so key actions are easy to locate.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new("Bileşen sistemi", "Component system"),
                description: Localized::new(
                    "Tipografi, renk ve tekrar eden arayüz parçaları Figma üzerinde düzenli bileşenler hâline getirildi.",
                    "Organized typography, colors, and recurring UI elements into reusable Figma components.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new("Duyarlı uyarlama", "Responsive adaptation"),
                description: Localized::new(
                    "Tüm ekranlar masaüstü ve mobil boyutlar için detaylandırılıp uygulamaya hazır teslim edildi.",
                    "Adapted all layouts across desktop and mobile breakpoints for clean implementation.",
                ),
            },
        ],
        media: ProjectMedia::Image {
            src: "/images/nodesty-preview.webp",
            live_url: "https://nodesty.com",
            display_host: "nodesty.com",
        },
    },
    Project {
        id: "mineplex-whats-new",
        slug: "whats-new-in-mineplex",
        category: Discipline::Production,
        title: Localized::new("What's New in Mineplex?", "What's New in Mineplex?"),
        summary: Localized::new(
            "Mineplex Games'in resmi duyuru videosu için bestelenen ve mikslenen orijinal müzik.",
            "Original soundtrack composed and mixed for Mineplex Games' official announcement video.",
        ),
        year: "2026",
        client: Localized::new("Mineplex Games", "Mineplex Games"),
        role: Localized::new("Müzik Prodüktörü (Music by Hero)", "Music Producer (Music by Hero)"),
        tools: &["FL Studio"],
        challenge: Localized::new(
            "Yedi dakikanın üzerindeki anlatımlı duyuru videosunda tempoyu korurken konuşma sesinin önüne geçmeyen dengeli bir müzik akışı kurmak.",
            "Keeping pacing engaging across a seven-minute narrated video while leaving clean space for the voiceover.",
        ),
        solution: Localized::new(
            "Videodaki bölüm geçişlerine göre dinamik olarak açılıp sakinleşen aranjman hazırlandı; orta frekanslar konuşmaya alan bırakacak şekilde mikslendi.",
            "Arranged section-aware transitions that follow the edit, mixed with midrange headroom for narration.",
        ),
        deliverables: &[
            Localized::new("Orijinal müzik prodüksiyonu (07:41)", "Original score production (07:41)"),
            Localized::new("Anlatıcı uyumlu miks ve master", "Voiceover-safe mix and master"),
        ],
        process_steps: &[
            ProjectProcessStep {
                title: Localized::new("Kurgu ve tempo", "Pacing & structure"),
                description: Localized::new(
                    "Video bölümleri incelenerek geçiş ve yükseliş noktaları zaman çizelgesine göre belirlendi.",
                    "Mapped video chapters to align musical transitions and energy shifts with the edit.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new("Beste ve aranjman", "Composition & arrangement"),
                description: Localized::new(
                    "FL Studio üzerinde synth ve ritmik katmanlarla videonun tonuna uygun müzik oluşturuldu.",
                    "Composed synth and rhythmic layers in FL Studio tailored to the reveal's tone.",
                ),
            },
            ProjectProcessStep {
                title: Localized::new("Miks ve master", "Mix & master"),
                description: Localized::new(
                    "Konuşma netliğini koruyan frekans dengesi ve YouTube yayın seviyesine uygun final master tamamlandı.",
                    "Balanced EQ around the vocal range and finished the master for YouTube playback.",
                ),
            },
        ],
        media: ProjectMedia::YouTube(YouTubeMedia {
            video_id: "vLPadeEIoPA",
            url: "https://www.youtube.com/watch?v=vLPadeEIoPA&t=3s",
            start_seconds: 3,
            channel: "Mineplex Games",
            credit_role: Localized::new(
                "Müzik: Hero · Mineplex Games",
                "Music by Hero · Mineplex Games",
            ),
        }),
    },
];

pub const DISCIPLINES: &[DisciplineItem] = &[
    DisciplineItem {
        title: Localized::new("UI/UX & Tasarım Sistemleri", "UI/UX & Design Systems"),
        description: Localized::new(
            "Web ve mobil ürünler için arayüz tasarımı, akış kurgusu ve Figma bileşen sistemleri.",
            "Interface design, user flows, and structured Figma component systems for web and mobile products.",
        ),
        tools: &["Figma"],
    },
    DisciplineItem {
        title: Localized::new("Grafik & Görsel Yönetim", "Graphic & Visual Direction"),
        description: Localized::new(
            "Marka kimliği, dijital kampanya görselleri, tipografi ve post-prodüksiyon.",
            "Brand identity, digital campaign visuals, typography, and photo post-production.",
        ),
        tools: &["Figma", "Photoshop"],
    },
    DisciplineItem {
        title: Localized::new("Müzik & Ses Prodüksiyonu", "Music & Audio Production"),
        description: Localized::new(
            "Oyun, video ve dijital içerikler için orijinal beste, aranjman, miks ve mastering.",
            "Original composition, arrangement, mixing, and mastering for games, video, and digital media.",
        ),
        tools: &["FL Studio"],
    },
];

pub const CORE_TOOLS: &[&str] = &["Figma", "Photoshop", "FL Studio"];

pub const WORKING_PRINCIPLES: &[WorkingPrinciple] = &[
    WorkingPrinciple {
        title: Localized::new("Kapsam ve araştırma", "Scope & context"),
        description: Localized::new(
            "Tasarım veya müziğe geçmeden önce projenin amacını, hedef kitlesini ve teknik sınırlarını netleştiririm.",
            "Clarifying goals, audience, and constraints before starting visual or audio work.",
        ),
    },
    WorkingPrinciple {
        title: Localized::new("Yapı ve hiyerarşi", "Structure & hierarchy"),
        description: Localized::new(
            "Görsel kalabalık yerine net tipografi, oran ve düzenli bileşenlerle sürdürülebilir bir yapı kurarım.",
            "Building clear typography, proportions, and maintainable systems instead of decorative noise.",
        ),
    },
    WorkingPrinciple {
        title: Localized::new("Temiz teslimat", "Clean handoff"),
        description: Localized::new(
            "Düzenli Figma dosyaları, üretime hazır görseller veya yayına hazır ses master'larıyla süreci tamamlarım.",
            "Delivering organized Figma files, production-ready visuals, or final audio masters.",
        ),
    },
];

pub const SOCIAL_LINKS: &[SocialLink] = &[
    SocialLink { name: "Behance", url: "https://behance.net" },
    SocialLink { name: "Dribbble", url: "https://dribbble.com" },
    SocialLink { name: "SoundCloud", url: "https://soundcloud.com" },
    SocialLink { name: "Spotify", url: "https://open.spotify.com" },
    SocialLink { name: "LinkedIn", url: "https://linkedin.com" },
    SocialLink { name: "GitHub", url: "https://github.com/heroartz" },
];
