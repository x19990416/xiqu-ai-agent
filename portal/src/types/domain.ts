export type Tone = "crimson" | "jade" | "amber" | "ink" | "blue";

export interface NavItem {
  label: string;
  shortLabel: string;
  to: string;
}

export interface ContentItem {
  id: string;
  title: string;
  subtitle: string;
  opera: string;
  category: string;
  duration: string;
  summary: string;
  note: string;
  tags: string[];
  tone: Tone;
  knowledgeIds: string[];
  ariaId?: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  quote: string;
  traits: string[];
  tone: Tone;
  relatedContentIds: string[];
  relatedAriaIds: string[];
}

export interface PracticeMetric {
  label: string;
  value: number;
}

export interface AriaItem {
  id: string;
  title: string;
  opera: string;
  role: string;
  school: string;
  difficulty: string;
  duration: string;
  summary: string;
  coachNote: string;
  lyricLines: string[];
  focus: string[];
  metrics: PracticeMetric[];
  tone: Tone;
}

export interface TaskItem {
  id: string;
  title: string;
  detail: string;
  reward: string;
  progress: number;
  tone: Tone;
}

export interface BadgeItem {
  id: string;
  title: string;
  detail: string;
  tone: Tone;
}

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export interface SearchSuggestion {
  id: string;
  label: string;
}

export interface ProfileSnapshot {
  name: string;
  title: string;
  intro: string;
  streak: number;
  favorites: number;
  learningMinutes: number;
  badges: number;
}

export interface PracticeEntry {
  id: string;
  title: string;
  time: string;
  score: number;
  note: string;
}

export interface WeeklyMark {
  day: string;
  done: boolean;
}
