export type Locale = "tr" | "en";

export type ThemeMode = "light" | "dark";

export interface LocalizedText {
  tr: string;
  en: string;
}

export type DisciplineCategory = "ui-ux" | "graphic" | "production";

export type FilterCategory = "all" | DisciplineCategory;

export type VisualArtworkVariant = "nodesty" | "mineplex-ost";

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectProcessStep {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SynthTrackPreset {
  bpm: number;
  musicalKey: string;
  durationSeconds: number;
  style: "ambient" | "electronic" | "lofi";
  rootMidi: number;
  chordProgression: readonly (readonly number[])[];
  accentColor: string;
  secondaryColor: string;
}

export interface AudioTrackData {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  genre: LocalizedText;
  durationFormatted: string;
  bpm: number;
  musicalKey: string;
  waveform: readonly number[];
  synthPreset: SynthTrackPreset;
  credits: LocalizedText;
}

interface BasePortfolioProject {
  id: string;
  slug: string;
  category: DisciplineCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  year: string;
  client: LocalizedText;
  role: LocalizedText;
  tools: readonly string[];
  tags: readonly LocalizedText[];
  artworkVariant: VisualArtworkVariant;
  accentGradient: string;
  featured?: boolean;
  challenge: LocalizedText;
  solution: LocalizedText;
  deliverables: readonly LocalizedText[];
  metrics: readonly ProjectMetric[];
  processSteps: readonly ProjectProcessStep[];
}

export interface VisualProject extends BasePortfolioProject {
  kind: "visual";
  category: "ui-ux" | "graphic";
  liveUrl?: string;
}

export interface YouTubeMedia {
  videoId: string;
  url: string;
  startSeconds?: number;
  durationFormatted: string;
  channel: string;
  creditRole: LocalizedText;
}

export interface AudioProject extends BasePortfolioProject {
  kind: "audio";
  category: "production";
  audio?: AudioTrackData;
  youtube?: YouTubeMedia;
}

export type PortfolioProject = VisualProject | AudioProject;

export interface SkillTool {
  name: string;
  level: number; // 0-100
  note: LocalizedText;
}

export interface SkillGroup {
  id: string;
  discipline: DisciplineCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  tools: readonly SkillTool[];
  highlights: readonly LocalizedText[];
}

export interface MethodologyStep {
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  disciplines: readonly DisciplineCategory[];
}

export type SocialPlatformId =
  | "behance"
  | "dribbble"
  | "soundcloud"
  | "spotify"
  | "linkedin"
  | "github";

export interface SocialLink {
  id: SocialPlatformId;
  name: string;
  handle: string;
  url: string;
  category: LocalizedText;
}
