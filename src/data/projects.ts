import type {
  MethodologyStep,
  PortfolioProject,
  SkillGroup,
  SocialLink,
} from "@/types/portfolio";

export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: "aether-os",
    slug: "aether-os-spatial-workspace",
    kind: "visual",
    category: "ui-ux",
    title: {
      tr: "Aether OS — Mekânsal Çalışma Arayüzü",
      en: "Aether OS — Spatial Productivity Workspace",
    },
    subtitle: {
      tr: "Çok katmanlı cam arayüz mimarisi & tasarım sistemi",
      en: "Multi-layered glass interface architecture & design system",
    },
    summary: {
      tr: "Yaratıcı ekipler için geliştirilen, optik derinlik ve mikro etkileşimlere dayalı yeni nesil masaüstü & mekânsal çalışma ortamı.",
      en: "A next-generation desktop and spatial workspace built for creative teams, rooted in optical depth and fluid micro-interactions.",
    },
    year: "2026",
    client: { tr: "Aether Labs (Konsept Ürün)", en: "Aether Labs (Product Concept)" },
    role: { tr: "Baş UI/UX Tasarımcısı & Prototipleme", en: "Lead UI/UX Designer & Prototyping" },
    tools: ["Figma", "Framer", "React", "TypeScript", "Motion"],
    tags: [
      { tr: "Tasarım Sistemi", en: "Design System" },
      { tr: "Mekânsal UI", en: "Spatial UI" },
      { tr: "Prototip", en: "Prototype" },
    ],
    artworkVariant: "aether-os",
    accentGradient: "from-sky-400/35 via-indigo-400/25 to-cyan-300/30",
    featured: true,
    challenge: {
      tr: "Karmaşık çoklu pencere iş akışlarında bilişsel yükü azaltırken görsel hiyerarşiyi opak duvarlar yerine ışık ve katmanlı yarı saydamlıkla kurmak.",
      en: "Reducing cognitive load across complex multi-window workflows while building visual hierarchy through light and layered translucency instead of heavy opaque chrome.",
    },
    solution: {
      tr: "3 seviyeli optik cam malzemesi (clear, frosted, tinted), klavye odaklı komut kapsülü ve yay fiziğine sahip geçiş animasyonlarıyla 140+ bileşenli modüler sistem oluşturuldu.",
      en: "Crafted a 140+ component modular system powered by three optical glass tiers (clear, frosted, tinted), a keyboard-first command capsule, and spring-driven spatial transitions.",
    },
    deliverables: [
      { tr: "140+ Figma Değişkenli Bileşen Kütüphanesi", en: "140+ Variable-Driven Figma Components" },
      { tr: "Framer İnteraktif Çalışma Prototipi", en: "Interactive Framer Workspace Prototype" },
      { tr: "React & Tailwind Token Mimarisi", en: "React & Tailwind Design Token Architecture" },
    ],
    metrics: [
      { label: { tr: "Görev Tamamlama Hızı", en: "Task Completion Speed" }, value: "+38%" },
      { label: { tr: "Bileşen Yeniden Kullanımı", en: "Component Reuse" }, value: "94%" },
      { label: { tr: "WCAG Kontrast Skoru", en: "WCAG Contrast Score" }, value: "AAA" },
    ],
    processSteps: [
      {
        title: { tr: "Kullanıcı Akış Haritalama", en: "User Flow Mapping" },
        description: {
          tr: "18 tasarımcı ve geliştiriciyle yapılan bağlamsal görüşmelerle pencere değiştirme darboğazları tespit edildi.",
          en: "Identified context-switching bottlenecks through contextual interviews with 18 designers and engineers.",
        },
      },
      {
        title: { tr: "Optik Malzeme & Token Sistemi", en: "Optical Material & Token System" },
        description: {
          tr: "Açık ve koyu modda yüksek okunabilirlik sağlayan bulanıklık, kenar yansıması ve gölge skalaları tanımlandı.",
          en: "Defined blur, specular rim, and elevation shadow scales ensuring crisp legibility across light and dark modes.",
        },
      },
      {
        title: { tr: "Etkileşimli Kod Prototipi", en: "Interactive Code Prototype" },
        description: {
          tr: "Framer Motion yay fiziği ile gerçek zamanlı his testleri yapılarak son mikro etkileşimler rafine edildi.",
          en: "Validated feel in real-time using Framer Motion spring physics to fine-tune every micro-interaction.",
        },
      },
    ],
  },
  {
    id: "veloce-fintech",
    slug: "veloce-wealth-mobile",
    kind: "visual",
    category: "ui-ux",
    title: {
      tr: "Veloce — Yeni Nesil Finans & Portföy Deneyimi",
      en: "Veloce — Modern Wealth & Fintech Experience",
    },
    subtitle: {
      tr: "Mobil bankacılık uygulaması & gerçek zamanlı veri görselleştirme",
      en: "Mobile banking app & real-time data visualization",
    },
    summary: {
      tr: "Çoklu döviz, anlık portföy takibi ve akıllı harcama içgörülerini zahmetsiz jestlerle sunan mobil finansal ürün tasarımı.",
      en: "A mobile financial product delivering multi-currency flows, instant portfolio analytics, and smart spending insights through effortless gestures.",
    },
    year: "2025",
    client: { tr: "Veloce Financial", en: "Veloce Financial" },
    role: { tr: "Ürün Tasarımcısı (UI/UX)", en: "Product Designer (UI/UX)" },
    tools: ["Figma", "Framer", "React", "TypeScript"],
    tags: [
      { tr: "Mobil Uygulama", en: "Mobile App" },
      { tr: "Fintech UX", en: "Fintech UX" },
      { tr: "Veri Görselleştirme", en: "Data Viz" },
    ],
    artworkVariant: "veloce-fintech",
    accentGradient: "from-emerald-400/30 via-teal-400/20 to-sky-400/30",
    challenge: {
      tr: "Yoğun finansal verileri yeni kullanıcıları korkutmadan, ileri düzey yatırımcıları ise yavaşlatmadan tek bir akışkan arayüzde sunmak.",
      en: "Presenting dense financial telemetry without overwhelming newcomers or slowing down seasoned investors inside one unified mobile interface.",
    },
    solution: {
      tr: "Kademeli bilgi açılımı (progressive disclosure), dokunsal jest destekli grafik scrubber ve sadeleştirilmiş 2 adımlı transfer akışı tasarlandı.",
      en: "Designed progressive disclosure cards, a haptic-ready chart scrubber, and a streamlined two-step transfer experience.",
    },
    deliverables: [
      { tr: "iOS & Android Tam Ekran Akışları (85+ Ekran)", en: "End-to-End iOS & Android Flows (85+ Screens)" },
      { tr: "Özel Finansal Grafik Bileşenleri", en: "Custom Financial Charting Components" },
      { tr: "Mikro Etkileşim & Hareket Kılavuzu", en: "Micro-Interaction & Motion Spec" },
    ],
    metrics: [
      { label: { tr: "Kayıt Dönüşümü", en: "Onboarding Conversion" }, value: "+44%" },
      { label: { tr: "App Store Puanı", en: "App Store Rating" }, value: "4.9★" },
      { label: { tr: "Transfer Süresi", en: "Transfer Time" }, value: "4.2s" },
    ],
    processSteps: [
      {
        title: { tr: "Bilgi Mimarisi Yeniden Kurulumu", en: "Information Architecture Overhaul" },
        description: {
          tr: "6 dağınık sekme 3 odaklanmış yaşam alanı etrafında birleştirildi.",
          en: "Consolidated six fragmented tabs into three focused financial hubs.",
        },
      },
      {
        title: { tr: "Erişilebilir Tipografi & Rakam Hizalama", en: "Tabular Numerals & Contrast" },
        description: {
          tr: "Anlık değişen bakiye ve grafikler için sabit genişlikli (tabular-nums) tipografi sistemi uygulandı.",
          en: "Implemented tabular-numeral hierarchies for crystal-clear live balance and chart scanning.",
        },
      },
    ],
  },
  {
    id: "monolith-biennale",
    slug: "monolith-architecture-biennale",
    kind: "visual",
    category: "graphic",
    title: {
      tr: "MONOLITH — Mimari & Işık Bienali Kimliği",
      en: "MONOLITH — Architecture & Light Biennale",
    },
    subtitle: {
      tr: "Marka kimliği, editoryal afiş serisi & kinetik tipografi",
      en: "Brand identity, editorial poster series & kinetic typography",
    },
    summary: {
      tr: "Brütalist mimari formlarla ışık kırılmasını birleştiren kapsamlı sergi kimliği, basılı katalog ve dijital yönlendirme sistemi.",
      en: "A comprehensive exhibition identity, print catalogue, and spatial wayfinding system uniting brutalist geometry with refracted light.",
    },
    year: "2026",
    client: { tr: "İstanbul Çağdaş Mekân Vakfı", en: "Contemporary Space Foundation" },
    role: { tr: "Sanat Yönetmeni & Grafik Tasarımcı", en: "Art Director & Graphic Designer" },
    tools: ["Illustrator", "Photoshop", "InDesign", "Blender", "After Effects"],
    tags: [
      { tr: "Marka Kimliği", en: "Brand Identity" },
      { tr: "Afiş & Baskı", en: "Print & Posters" },
      { tr: "3D Görsel", en: "3D Visuals" },
    ],
    artworkVariant: "monolith-biennale",
    accentGradient: "from-amber-400/30 via-orange-400/20 to-rose-400/25",
    featured: true,
    challenge: {
      tr: "Hem fiziksel galeri duvarlarında hem de dijital ekranlarda aynı heykelsi ağırlığı koruyan esnek bir görsel sistem yaratmak.",
      en: "Creating a flexible visual language that carries the same sculptural presence across gallery walls, print books, and digital displays.",
    },
    solution: {
      tr: "Modüler ızgara üzerine oturan değişken kalınlıklı tipografi, Blender ile üretilmiş buzlu cam monolit renderları ve gümüş folyo baskı detayları geliştirildi.",
      en: "Developed a modular grid typography system paired with Blender frosted-glass monolith renders and tactile silver-foil print finishes.",
    },
    deliverables: [
      { tr: "Tam Marka Kimliği & Kullanım Kılavuzu", en: "Complete Brand Guidelines & Visual System" },
      { tr: "12 Parçalık Sergi Afiş & Katalog Serisi", en: "12-Piece Exhibition Poster & Catalogue Series" },
      { tr: "Kinetik Tipografi Tanıtım Filmleri", en: "Kinetic Typography Launch Stings" },
    ],
    metrics: [
      { label: { tr: "Sergi Ziyaretçisi", en: "Exhibition Visitors" }, value: "62K+" },
      { label: { tr: "Basılı Katalog", en: "Printed Editions" }, value: "5,000" },
      { label: { tr: "Ödül / Seçki", en: "Design Features" }, value: "3x" },
    ],
    processSteps: [
      {
        title: { tr: "Konsept & Görsel Araştırma", en: "Concept & Visual Direction" },
        description: {
          tr: "Doğal ışığın beton ve buzlu cam yüzeylerdeki kırılma açıları etüt edilerek renk ve doku paleti çıkarıldı.",
          en: "Studied natural light refraction across concrete and frosted glass to extract the core material palette.",
        },
      },
      {
        title: { tr: "Tipografik Sistem & 3D Uygulama", en: "Typographic Grid & 3D Craft" },
        description: {
          tr: "Özel 12 sütunlu İsviçre ızgarası ile Blender ışın izleme (raytraced) görseller harmanlandı.",
          en: "Fused a strict 12-column Swiss editorial grid with raytraced Blender glass monoliths.",
        },
      },
    ],
  },
  {
    id: "subterranean-glass",
    slug: "subterranean-glass-score",
    kind: "audio",
    category: "production",
    title: {
      tr: "Subterranean Glass — Orijinal Ambient Beste",
      en: "Subterranean Glass — Original Ambient Score",
    },
    subtitle: {
      tr: "Analog synth katmanları, kristal arpejler & sinematik miksaj",
      en: "Analog synth layers, crystalline arpeggios & cinematic mixing",
    },
    summary: {
      tr: "Dijital sanat sergisi için bestelenen; cam tınıları, sıcak analog pad'ler ve derin sub-bass dokularını birleştiren mekânsal ses tasarımı.",
      en: "An atmospheric spatial composition scored for a digital art installation, weaving crystalline harmonics, warm analog pads, and deep sub-bass.",
    },
    year: "2026",
    client: { tr: "Lumen Audiovisual Exhibition", en: "Lumen Audiovisual Exhibition" },
    role: { tr: "Müzik Prodüktörü & Ses Tasarımcısı", en: "Music Producer & Sound Designer" },
    tools: ["Ableton Live", "Serum", "Valhalla VintageVerb", "FabFilter", "DaVinci Resolve"],
    tags: [
      { tr: "Ambient Prodüksiyon", en: "Ambient Production" },
      { tr: "Ses Tasarımı", en: "Sound Design" },
      { tr: "Miks & Mastering", en: "Mix & Master" },
    ],
    artworkVariant: "subterranean-glass",
    accentGradient: "from-violet-500/35 via-fuchsia-400/20 to-sky-400/30",
    featured: true,
    challenge: {
      tr: "Yüksek tavanlı bir sergi mekânında yankılanmadan netliğini koruyan, izleyiciyi bunaltmadan içine çeken sürekli bir ses atmosferi oluşturmak.",
      en: "Crafting an enveloping sonic atmosphere that remains clear in a reverberant gallery hall without causing listener fatigue.",
    },
    solution: {
      tr: "D Minör armonik spektrumda katmanlı sinüs/üçgen osilatör dokuları, hafif detune edilmiş kristal arpejler ve kontrollü alt frekans dengesiyle mikslendi.",
      en: "Mixed layered sine/triangle harmonic pads in D Minor with delicately detuned crystalline arpeggios and sculpted low-end clarity.",
    },
    deliverables: [
      { tr: "Stereo & 4-Kanal Mekânsal Master (24-bit / 48kHz)", en: "Stereo & Quad Spatial Masters (24-bit / 48kHz)" },
      { tr: "Sergi Video Senkronize Stem Paketleri", en: "Video-Synced Exhibition Stems" },
      { tr: "Özel Foley & Cam Rezonans Örnekleri", en: "Custom Foley & Glass Resonance Samples" },
    ],
    metrics: [
      { label: { tr: "Tempo", en: "Tempo" }, value: "96 BPM" },
      { label: { tr: "Ton", en: "Key" }, value: "D Min" },
      { label: { tr: "Dinlenme", en: "Streams" }, value: "128K+" },
    ],
    processSteps: [
      {
        title: { tr: "Ses Paleti & Foley Kaydı", en: "Sonic Palette & Foley Recording" },
        description: {
          tr: "Gerçek kristal kadeh ve metal rezonansları kaydedilerek granüler sentezleyicilere dönüştürüldü.",
          en: "Recorded acoustic glass chimes and metallic resonances, transforming them into granular synth instruments.",
        },
      },
      {
        title: { tr: "Düzenleme & Mekânsal Miks", en: "Arrangement & Spatial Mixing" },
        description: {
          tr: "Geniş stereo alan ve sıcak teyp doygunluğuyla organik bir nefes alan prodüksiyon elde edildi.",
          en: "Balanced wide stereo imaging and subtle tape saturation for an organic, breathing final master.",
        },
      },
    ],
    audio: {
      id: "track-subterranean-glass",
      title: { tr: "Subterranean Glass (Master Mix)", en: "Subterranean Glass (Master Mix)" },
      subtitle: { tr: "Ambient Electronic · 24-bit Studio Preview", en: "Ambient Electronic · 24-bit Studio Preview" },
      genre: { tr: "Ambient / Sinematik", en: "Ambient / Cinematic" },
      durationFormatted: "02:48",
      bpm: 96,
      musicalKey: "D Min",
      waveform: [
        18, 24, 32, 28, 42, 56, 48, 64, 72, 60, 52, 68, 84, 78, 92, 86,
        74, 62, 58, 70, 88, 95, 82, 76, 68, 80, 90, 84, 72, 64, 78, 88,
        76, 62, 54, 66, 74, 58, 46, 38, 44, 34, 26, 20,
      ],
      synthPreset: {
        bpm: 96,
        musicalKey: "D Min",
        durationSeconds: 168,
        style: "ambient",
        rootMidi: 50, // D3
        chordProgression: [
          [50, 57, 62, 65, 69], // Dm9
          [46, 53, 58, 62, 65], // Bbmaj7
          [48, 55, 60, 64, 67], // C6/9
          [45, 52, 57, 60, 64], // Am7
        ],
        accentColor: "#8b5cf6",
        secondaryColor: "#38bdf8",
      },
      credits: {
        tr: "Beste, Ses Tasarımı & Mastering: Caner Kaya · Ableton Live 12",
        en: "Composition, Sound Design & Mastering: Caner Kaya · Ableton Live 12",
      },
    },
  },
  {
    id: "neon-pulse",
    slug: "neon-pulse-sonic-branding",
    kind: "audio",
    category: "production",
    title: {
      tr: "Neon Pulse — Marka Ses Kimliği & Arayüz SFX",
      en: "Neon Pulse — Sonic Branding & UI SFX Suite",
    },
    subtitle: {
      tr: "Elektronik ritmik kimlik, ürün açılış melodisi & mikro sesler",
      en: "Electronic rhythmic identity, product mnemonic & micro-SFX",
    },
    summary: {
      tr: "Teknoloji markasının donanım ve mobil uygulaması için tasarlanan imza ses logosu, dokunsal tıklama SFX kütüphanesi ve lansman müziği.",
      en: "Signature sonic logo, tactile UI micro-sound library, and launch film soundtrack engineered for a flagship tech brand.",
    },
    year: "2025",
    client: { tr: "Pulse Interactive", en: "Pulse Interactive" },
    role: { tr: "Ses Direktörü & Prodüktör", en: "Audio Director & Producer" },
    tools: ["FL Studio", "Ableton Live", "Pro-Q 3", "DaVinci Resolve"],
    tags: [
      { tr: "Sonic Branding", en: "Sonic Branding" },
      { tr: "UI SFX", en: "UI SFX" },
      { tr: "Elektronik", en: "Electronic" },
    ],
    artworkVariant: "neon-pulse",
    accentGradient: "from-cyan-400/35 via-sky-500/25 to-emerald-400/25",
    challenge: {
      tr: "Hem 1.5 saniyelik uygulama açılışında hem de 2 dakikalık lansman filminde anında tanınan parlak, cam gibi net bir sonik imza üretmek.",
      en: "Creating an instantly recognizable, crystal-clear sonic signature that works equally well as a 1.5-second app chime and a 2-minute launch film score.",
    },
    solution: {
      tr: "4 notalık armonik motif etrafında 64 adet arayüz mikro sesi ve 118 BPM enerjik elektronik tema parçası üretildi.",
      en: "Built a 64-asset UI micro-sound kit and an energetic 118 BPM electronic anthem anchored around a memorable 4-note harmonic motif.",
    },
    deliverables: [
      { tr: "Marka Ses Logosu (3 Varyasyon)", en: "Brand Sonic Logo (3 Variations)" },
      { tr: "64 Parçalık UI/UX Mikro Ses Kütüphanesi", en: "64-Asset UI/UX Micro-Sound Library" },
      { tr: "Lansman Filmi Orijinal Soundtrack", en: "Launch Film Original Soundtrack" },
    ],
    metrics: [
      { label: { tr: "Tempo", en: "Tempo" }, value: "118 BPM" },
      { label: { tr: "SFX Varlığı", en: "SFX Assets" }, value: "64" },
      { label: { tr: "Ton", en: "Key" }, value: "F# Min" },
    ],
    processSteps: [
      {
        title: { tr: "Marka Karakteri → Frekans Analizi", en: "Brand Archetype to Sound" },
        description: {
          tr: "Markanın 'hızlı, şeffaf ve hassas' değerleri yüksek harmonikli FM zil tınıları ve sıkı perküsyonlarla eşleştirildi.",
          en: "Mapped brand traits—fast, translucent, precise—to bright FM bell harmonics and tight transient percussion.",
        },
      },
      {
        title: { tr: "Cihaz Hoparlörü Optimizasyonu", en: "Multi-Device Translation" },
        description: {
          tr: "Telefon hoparlöründen stüdyo monitörüne kadar tüm sistemlerde tutarlı duyum için faz ve dinamik kontrol uygulandı.",
          en: "Tuned dynamics and phase coherence for flawless playback from smartphone speakers to cinema systems.",
        },
      },
    ],
    audio: {
      id: "track-neon-pulse",
      title: { tr: "Neon Pulse (Launch Theme)", en: "Neon Pulse (Launch Theme)" },
      subtitle: { tr: "Electronic Groove · Sonic Identity Demo", en: "Electronic Groove · Sonic Identity Demo" },
      genre: { tr: "Elektronik / Sonic ID", en: "Electronic / Sonic ID" },
      durationFormatted: "01:54",
      bpm: 118,
      musicalKey: "F# Min",
      waveform: [
        26, 48, 38, 66, 54, 78, 62, 86, 70, 92, 64, 82, 58, 94, 76, 88,
        66, 90, 74, 62, 84, 96, 78, 68, 86, 92, 72, 60, 80, 88, 68, 76,
        90, 82, 64, 74, 86, 62, 54, 68, 48, 40, 32, 24,
      ],
      synthPreset: {
        bpm: 118,
        musicalKey: "F# Min",
        durationSeconds: 114,
        style: "electronic",
        rootMidi: 54, // F#3
        chordProgression: [
          [54, 61, 66, 69, 73], // F#m9
          [50, 57, 62, 66, 69], // Dmaj7
          [52, 59, 64, 68, 71], // E6
          [49, 56, 61, 64, 68], // C#m7
        ],
        accentColor: "#06b6d4",
        secondaryColor: "#10b981",
      },
      credits: {
        tr: "Prodüksiyon & Ses Mühendisliği: Caner Kaya · FL Studio & Ableton",
        en: "Production & Sound Engineering: Caner Kaya · FL Studio & Ableton",
      },
    },
  },
  {
    id: "solstice-botanicals",
    slug: "solstice-botanicals-packaging",
    kind: "visual",
    category: "graphic",
    title: {
      tr: "Solstice — Botanik Parfümeri & Ambalaj Sistemi",
      en: "Solstice — Botanical Perfumery & Packaging",
    },
    subtitle: {
      tr: "Lüks ambalaj tasarımı, 3D ürün görselleştirme & art direction",
      en: "Luxury packaging design, 3D product visualization & art direction",
    },
    summary: {
      tr: "Buzlu cam şişe formu, minimal serif-sans tipografi dengesi ve sıcak gün ışığı estetiğiyle tasarlanan niş koku markası.",
      en: "A niche fragrance identity defined by frosted glass vessel ergonomics, refined typographic contrast, and sunlit botanical art direction.",
    },
    year: "2025",
    client: { tr: "Solstice Atelier", en: "Solstice Atelier" },
    role: { tr: "Marka & Ambalaj Tasarımcısı", en: "Brand & Packaging Designer" },
    tools: ["Illustrator", "Photoshop", "Blender", "InDesign"],
    tags: [
      { tr: "Ambalaj", en: "Packaging" },
      { tr: "3D Render", en: "3D Render" },
      { tr: "Art Direction", en: "Art Direction" },
    ],
    artworkVariant: "solstice-botanicals",
    accentGradient: "from-rose-400/30 via-amber-300/25 to-orange-300/30",
    challenge: {
      tr: "Sürdürülebilir, geri dönüştürülebilir materyaller kullanarak yüksek segment lüks algısını zahmetsizce yansıtmak.",
      en: "Conveying unmistakable quiet luxury while committing 100% to recyclable paper stocks and refillable frosted glass.",
    },
    solution: {
      tr: "Kabartmalı pamuklu kâğıt kutular, yarı şeffaf etiket sistemi ve gün doğumu renk geçişli kampanya 3D sahneleri oluşturuldu.",
      en: "Crafted blind-debossed cotton paper boxes, translucent glass labels, and golden-hour 3D campaign imagery in Blender.",
    },
    deliverables: [
      { tr: "5 Koku İçin Ambalaj & Şişe Formu", en: "Packaging & Bottle System for 5 Scents" },
      { tr: "Fotogerçekçi Blender 3D Kampanya Seti", en: "Photorealistic Blender 3D Campaign Suite" },
      { tr: "E-Ticaret & Sosyal Medya Görsel Kılavuzu", en: "Digital & Social Visual Playbook" },
    ],
    metrics: [
      { label: { tr: "İlk Seri Satışı", en: "Launch Sell-Through" }, value: "72h" },
      { label: { tr: "Perakende Noktası", en: "Retail Stockists" }, value: "24" },
      { label: { tr: "Geri Dönüşüm", en: "Recyclable Material" }, value: "100%" },
    ],
    processSteps: [
      {
        title: { tr: "Malzeme & Şişe Etüdü", en: "Material & Vessel Exploration" },
        description: {
          tr: "Mat kumlanmış cam ile dokulu doğal kâğıt arasındaki kontrast üzerine prototipler üretildi.",
          en: "Prototyped tactile contrasts between sandblasted frosted glass and uncoated mineral paper.",
        },
      },
      {
        title: { tr: "3D Işık & Kampanya Çekimi", en: "3D Lighting & Art Direction" },
        description: {
          tr: "Blender Cycles motoruyla gerçek cam kırılım indeksine (IOR 1.52) sahip kampanya görselleri hazırlandı.",
          en: "Rendered photorealistic refractive glass visuals in Blender Cycles calibrated to optical glass IOR 1.52.",
        },
      },
    ],
  },
  {
    id: "velvet-horizon",
    slug: "velvet-horizon-modular-tape",
    kind: "audio",
    category: "production",
    title: {
      tr: "Velvet Horizon — Lo-Fi & Modular Tape Session",
      en: "Velvet Horizon — Lo-Fi & Modular Tape Session",
    },
    subtitle: {
      tr: "Sıcak elektrik piyano akorları, teyp dokusu & görsel-işitsel kayıt",
      en: "Warm electric piano chords, tape saturation & audiovisual session",
    },
    summary: {
      tr: "Gece stüdyo seanslarından doğan; yumuşak Rhodes akorları, kaset sıcaklığı ve DaVinci Resolve ile renklendirilmiş görsel eşlikçi prodüksiyon.",
      en: "Born from late-night studio sessions—lush electric piano voicings, warm tape harmonics, and color-graded audiovisual storytelling.",
    },
    year: "2025",
    client: { tr: "Bağımsız EP Yayını", en: "Independent EP Release" },
    role: { tr: "Prodüktör, Besteci & Video Kurgu", en: "Producer, Composer & Video Editor" },
    tools: ["Ableton Live", "FL Studio", "DaVinci Resolve", "After Effects"],
    tags: [
      { tr: "Lo-Fi / Chill", en: "Lo-Fi / Chill" },
      { tr: "Görsel-İşitsel", en: "Audiovisual" },
      { tr: "EP Prodüksiyon", en: "EP Production" },
    ],
    artworkVariant: "velvet-horizon",
    accentGradient: "from-amber-400/30 via-rose-400/25 to-indigo-400/30",
    challenge: {
      tr: "Dijital prodüksiyon hassasiyetini kaybetmeden analog kaset kayıtlarının samimi, kusurlu sıcaklığını yakalamak.",
      en: "Capturing the intimate, imperfect warmth of analog tape recordings without sacrificing modern stereo depth and polish.",
    },
    solution: {
      tr: "82 BPM C Maj7 caz yürüyüşü, hafif pitch-drift modülasyonu, organik davul groove'u ve 16mm film emülasyonlu video eşliğiyle tamamlandı.",
      en: "Paired an 82 BPM Cmaj7 jazzy progression with gentle pitch-drift modulation, organic pocket drums, and a 16mm-graded companion visual.",
    },
    deliverables: [
      { tr: "4 Parçalık Dijital & Plak Master EP", en: "4-Track Digital & Vinyl Master EP" },
      { tr: "DaVinci Resolve 4K Stüdyo Performans Videosu", en: "DaVinci Resolve 4K Live Session Film" },
      { tr: "Spotify Canvas & Kapak Tasarımı", en: "Spotify Canvas & Album Sleeve Artwork" },
    ],
    metrics: [
      { label: { tr: "Tempo", en: "Tempo" }, value: "82 BPM" },
      { label: { tr: "Ton", en: "Key" }, value: "C Maj7" },
      { label: { tr: "Editoryal Liste", en: "Editorial Playlists" }, value: "11" },
    ],
    processSteps: [
      {
        title: { tr: "Armonik Eskiz & Groove", en: "Harmonic Sketch & Groove" },
        description: {
          tr: "Canlı MIDI klavye performansıyla insani zamanlama hissi korunarak temel akor döngüsü kaydedildi.",
          en: "Recorded unquantized live MIDI keys to preserve human phrasing and laid-back rhythmic pocket.",
        },
      },
      {
        title: { tr: "Görsel-İşitsel Renklendirme", en: "Audiovisual Color & Sync" },
        description: {
          tr: "DaVinci Resolve'da sıcak amber gölgelerle sesin dokusal hissini eşleyen görsel atmosfer oluşturuldu.",
          en: "Graded warm amber highlights in DaVinci Resolve so the visual mood mirrors the track's analog tone.",
        },
      },
    ],
    audio: {
      id: "track-velvet-horizon",
      title: { tr: "Velvet Horizon (Tape Session)", en: "Velvet Horizon (Tape Session)" },
      subtitle: { tr: "Warm Lo-Fi Keys · Stereo Master", en: "Warm Lo-Fi Keys · Stereo Master" },
      genre: { tr: "Lo-Fi / Modular", en: "Lo-Fi / Modular" },
      durationFormatted: "03:12",
      bpm: 82,
      musicalKey: "C Maj7",
      waveform: [
        22, 34, 46, 52, 44, 58, 66, 60, 50, 62, 74, 68, 56, 64, 78, 72,
        66, 58, 70, 82, 76, 64, 54, 68, 76, 84, 70, 60, 52, 66, 74, 68,
        58, 62, 72, 60, 48, 54, 46, 38, 34, 28, 22, 18,
      ],
      synthPreset: {
        bpm: 82,
        musicalKey: "C Maj7",
        durationSeconds: 192,
        style: "lofi",
        rootMidi: 48, // C3
        chordProgression: [
          [48, 55, 59, 64, 67], // Cmaj7
          [45, 52, 55, 60, 64], // Am7
          [50, 57, 60, 64, 69], // Dm9
          [43, 50, 53, 59, 64], // G13
        ],
        accentColor: "#f59e0b",
        secondaryColor: "#fb7185",
      },
      credits: {
        tr: "Tuşlular, Miks & Video Kurgu: Caner Kaya · Ableton & DaVinci Resolve",
        en: "Keys, Mixing & Film Edit: Caner Kaya · Ableton & DaVinci Resolve",
      },
    },
  },
  {
    id: "kinetik-daw",
    slug: "kinetik-audio-controller",
    kind: "visual",
    category: "ui-ux",
    title: {
      tr: "Kinetik — Web Tabanlı Modüler Synth & DAW Arayüzü",
      en: "Kinetik — Browser Modular Synth & DAW UI",
    },
    subtitle: {
      tr: "Prodüktörler için düşük gecikmeli, dokunmatik ses kontrol arayüzü",
      en: "Low-latency, tactile audio control surface built for producers",
    },
    summary: {
      tr: "UI/UX uzmanlığı ile müzik prodüktörlüğünü kesiştiren; tarayıcıda çalışan gerçek zamanlı modüler synth ve mikser arayüz tasarımı.",
      en: "Where UI/UX craft meets music production—a real-time browser-based modular synthesizer and mixer interface.",
    },
    year: "2026",
    client: { tr: "Kinetik Audio", en: "Kinetik Audio" },
    role: { tr: "Ürün Tasarımcısı & Frontend Geliştirici", en: "Product Designer & Frontend Engineer" },
    tools: ["Figma", "React", "TypeScript", "Framer", "Ableton Live"],
    tags: [
      { tr: "Audio UI", en: "Audio UI" },
      { tr: "Web Uygulaması", en: "Web App" },
      { tr: "Design Engineering", en: "Design Engineering" },
    ],
    artworkVariant: "kinetik-daw",
    accentGradient: "from-indigo-500/35 via-purple-400/25 to-cyan-400/25",
    challenge: {
      tr: "Geleneksel donanım synth'lerin dokunsal keyfini karmaşık kablolama olmadan modern, karanlık stüdyo ortamına uygun bir web arayüzüne taşımak.",
      en: "Translating the tactile joy of hardware synthesizers into a studio-ready web interface without visual clutter.",
    },
    solution: {
      tr: "Karanlık stüdyo göz yorgunluğunu önleyen füme cam modüller, yüksek hassasiyetli döner potanslar (rotary knobs) ve canlı spektrum geri bildirimi geliştirildi.",
      en: "Crafted dark-studio smoked glass racks, high-precision rotary encoders, and real-time spectral feedback widgets.",
    },
    deliverables: [
      { tr: "Modüler Synth & Mikser UI Kiti", en: "Modular Synth & Mixer UI Kit" },
      { tr: "React + Web Audio Etkileşimli Demo", en: "Interactive React + Web Audio Prototype" },
      { tr: "Klavye & MIDI Kontrol Ergonomi Rehberi", en: "Keyboard & MIDI Mapping Ergonomics" },
    ],
    metrics: [
      { label: { tr: "Kullanıcı Tutma", en: "Session Retention" }, value: "+61%" },
      { label: { tr: "Kare Hızı", en: "UI Frame Rate" }, value: "120fps" },
      { label: { tr: "Beta Prodüktör", en: "Beta Producers" }, value: "3.4K" },
    ],
    processSteps: [
      {
        title: { tr: "Stüdyo Ergonomi Testleri", en: "Studio Ergonomics Testing" },
        description: {
          tr: "Karanlık stüdyo ışığında göz yormayan parlaklık oranları ve hızlı parametre erişimi test edildi.",
          en: "Tested luminance ratios and parameter reach under dim studio lighting conditions.",
        },
      },
      {
        title: { tr: "Bileşen Mühendisliği", en: "Component Engineering" },
        description: {
          tr: "TypeScript ile yeniden kullanılabilir döner düğme, XY pad ve osiloskop bileşenleri geliştirildi.",
          en: "Engineered reusable TypeScript rotary knobs, XY pads, and oscilloscope canvases.",
        },
      },
    ],
  },
  {
    id: "nocturne-festival",
    slug: "nocturne-audiovisual-festival",
    kind: "visual",
    category: "graphic",
    title: {
      tr: "Nocturne '26 — Görsel-İşitsel Festival Kimliği",
      en: "Nocturne '26 — Audiovisual Festival Identity",
    },
    subtitle: {
      tr: "Sahne görselleri, hareketli afişler & festival marka evreni",
      en: "Stage visuals, motion posters & festival brand universe",
    },
    summary: {
      tr: "Elektronik müzik ve dijital sanatı buluşturan 3 günlük festival için ses reaktif sahne görselleri, bileklikler ve sosyal medya sistemi.",
      en: "Audio-reactive stage graphics, festival wristbands, and motion poster system for a 3-day electronic music and digital art festival.",
    },
    year: "2026",
    client: { tr: "Nocturne Collective", en: "Nocturne Collective" },
    role: { tr: "Görsel Yönetmen & Hareket Tasarımcısı", en: "Visual Director & Motion Designer" },
    tools: ["Photoshop", "Illustrator", "Blender", "After Effects", "DaVinci Resolve"],
    tags: [
      { tr: "Festival Kimliği", en: "Festival Identity" },
      { tr: "Sahne Görseli", en: "Stage Visuals" },
      { tr: "Motion Design", en: "Motion Design" },
    ],
    artworkVariant: "nocturne-festival",
    accentGradient: "from-fuchsia-500/35 via-indigo-500/25 to-cyan-400/30",
    challenge: {
      tr: "20'den fazla sanatçının sahne performansına uyum sağlarken festivalin bütünsel görsel imzasını koruyan dinamik bir sistem kurmak.",
      en: "Building a cohesive festival identity dynamic enough to adapt across 20+ live electronic performances.",
    },
    solution: {
      tr: "Ses frekanslarına tepki veren prizmatik cam halkalar, yüksek kontrastlı tipografi şablonları ve LED sahne döngüleri üretildi.",
      en: "Produced audio-reactive prismatic glass rings, bold typographic templates, and seamless 4K LED stage visual loops.",
    },
    deliverables: [
      { tr: "Ana Festival Kimliği & Sanatçı Lineup Sistemi", en: "Core Festival Identity & Lineup System" },
      { tr: "4K LED Sahne Görsel Paketleri", en: "4K LED Stage Visual Loops" },
      { tr: "Baskı, Merch & Sosyal Medya Hareket Kiti", en: "Print, Merch & Social Motion Kit" },
    ],
    metrics: [
      { label: { tr: "Katılımcı", en: "Attendees" }, value: "14K+" },
      { label: { tr: "Sosyal Erişim", en: "Social Reach" }, value: "1.8M" },
      { label: { tr: "Sahne Ekranı", en: "Stage Loops" }, value: "36" },
    ],
    processSteps: [
      {
        title: { tr: "Işık & Ses Senkronizasyonu", en: "Light & Audio Synchronization" },
        description: {
          tr: "Bas ve tiz frekans aralıklarına göre şekil değiştiren Blender geometri düğümleri tasarlandı.",
          en: "Built Blender geometry nodes responding organically to bass and high-frequency energy.",
        },
      },
      {
        title: { tr: "Çoklu Mecra Uyarlaması", en: "Cross-Channel Rollout" },
        description: {
          tr: "Dev sahne ekranlarından dikey sosyal medya hikayelerine kadar eksiksiz tasarım sistemi uygulandı.",
          en: "Scaled the identity seamlessly from massive LED stages down to vertical social motion templates.",
        },
      },
    ],
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "ui-ux",
    discipline: "ui-ux",
    title: { tr: "UI/UX & Dijital Ürün", en: "UI/UX & Digital Product" },
    subtitle: { tr: "Etkileşim Mimarisi · Tasarım Sistemleri · Frontend", en: "Interaction Architecture · Design Systems · Frontend" },
    description: {
      tr: "Araştırmadan piksel hassasiyetinde üretime hazır bileşenlere kadar yüksek etkileşimli web ve mobil ürün deneyimleri tasarlıyor, kodla prototipliyorum.",
      en: "Designing and code-prototyping high-craft web and mobile products—from user research to production-ready component libraries.",
    },
    tools: [
      { name: "Figma", level: 98, note: { tr: "Tasarım Sistemleri & Değişkenler", en: "Design Systems & Variables" } },
      { name: "Framer", level: 92, note: { tr: "Akışkan İnteraktif Prototipler", en: "Fluid Interactive Prototypes" } },
      { name: "React / TypeScript", level: 90, note: { tr: "Tasarım Mühendisliği & UI Kodu", en: "Design Engineering & UI Code" } },
      { name: "Tailwind & Motion", level: 94, note: { tr: "Mikro Etkileşim & Yay Fiziği", en: "Micro-Interactions & Springs" } },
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
    subtitle: { tr: "Marka Kimliği · Tipografi · 3D Estetik", en: "Brand Identity · Typography · 3D Craft" },
    description: {
      tr: "Markalar için akılda kalıcı kimlik sistemleri, editoryal düzenler, ambalaj tasarımları ve fotogerçekçi 3D görsel evrenler kurguluyorum.",
      en: "Crafting memorable visual identities, Swiss-inspired editorial layouts, packaging systems, and tactile 3D imagery.",
    },
    tools: [
      { name: "Adobe Creative Suite", level: 96, note: { tr: "Illustrator, Photoshop, InDesign, AE", en: "Illustrator, Photoshop, InDesign, AE" } },
      { name: "Blender 3D", level: 88, note: { tr: "Cam Materyal, Işık & Ürün Render", en: "Glass Shaders, Lighting & Product Renders" } },
      { name: "Tipografi & Grid", level: 95, note: { tr: "Marka & Editoryal Sistemler", en: "Brand & Editorial Systems" } },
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
    subtitle: { tr: "Müzik Prodüksiyonu · Sonic Branding · Medya", en: "Music Production · Sonic Branding · Media" },
    description: {
      tr: "Orijinal elektronik & ambient bestelerden dijital ürünler için mikro ses kütüphanelerine ve renk derecelendirilmiş video kurgusuna kadar işitsel-görsel hikâyeler üretiyorum.",
      en: "Producing original electronic & ambient scores, tactile UI sound kits, and color-graded audiovisual narratives.",
    },
    tools: [
      { name: "Ableton Live", level: 95, note: { tr: "Sentez, Düzenleme & Canlı Set", en: "Synthesis, Arrangement & Live" } },
      { name: "FL Studio", level: 91, note: { tr: "Ritim Programlama & Beat Tasarımı", en: "Rhythm Programming & Beat Craft" } },
      { name: "DaVinci Resolve", level: 89, note: { tr: "Kurgu, Renk & Ses Senkronizasyonu", en: "Editing, Color & Audio Sync" } },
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
    subtitle: { tr: "Anlamı ve duyguyu netleştirme", en: "Clarifying intent and emotion" },
    description: {
      tr: "Projenin hedef kitlesini, marka sesini ve teknik sınırlarını derinlemesine analiz ederek görsel ve işitsel yönü tek bir yaratıcı eksende toplarım.",
      en: "Analyzing audience behavior, brand voice, and technical scope to align visual and sonic direction around one clear creative thesis.",
    },
    disciplines: ["ui-ux", "graphic", "production"],
  },
  {
    number: "02",
    title: { tr: "Görsel & Sistem Mimarisi", en: "Visual & System Architecture" },
    subtitle: { tr: "Tipografi, ışık ve bileşen düzeni", en: "Typography, light, and components" },
    description: {
      tr: "Güçlü bir ızgara sistemi, rafine renk paleti ve ölçeklenebilir arayüz bileşenleriyle hem estetik hem sürdürülebilir tasarım dilini kurarım.",
      en: "Building enduring design languages with disciplined grids, optical material hierarchy, and scalable interface components.",
    },
    disciplines: ["graphic", "ui-ux"],
  },
  {
    number: "03",
    title: { tr: "Hareket & Ses Katmanı", en: "Motion & Sonic Layer" },
    subtitle: { tr: "Ürüne ritim ve derinlik kazandırma", en: "Giving experiences rhythm and depth" },
    description: {
      tr: "Yay fiziğiyle nefes alan mikro animasyonlar, etkileşimli kod prototipleri ve atmosferi tamamlayan özgün ses tasarımıyla deneyimi canlandırırım.",
      en: "Bringing static work alive through spring-driven motion, interactive code prototypes, and bespoke soundscapes.",
    },
    disciplines: ["ui-ux", "production"],
  },
  {
    number: "04",
    title: { tr: "Rafine Teslimat", en: "Refined Delivery" },
    subtitle: { tr: "Üretime hazır mükemmeliyet", en: "Production-ready precision" },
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
