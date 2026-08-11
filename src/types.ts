export type Category = 'colors' | 'animals' | 'family' | 'numbers';

export interface WordItem {
  id: string;
  word: string; // In English (e.g., "yellow")
  translation: string; // In Spanish (e.g., "amarillo")
  icon: string; // Unicode emoji (e.g., "🟡")
  category: Category;
  phonetics?: string; // e.g. "yel-ou"
  distractors?: string[]; // Optional custom distractors for multiple choice
}

export type MiniGameType = 'dictation' | 'unscramble' | 'multipleChoice';

export interface Team {
  id: string;
  name: string;
  color: string; // Tailwind color theme e.g., 'emerald', 'sky', 'amber', 'rose'
  bgClass: string;
  textClass: string;
  borderClass: string;
  badgeBg: string;
  score: number;
  level: number;
  icon: string;
}

export type ScreenState = 'start' | 'teamSetup' | 'instructions' | 'game' | 'results';

export interface Challenge {
  wordItem: WordItem;
  type: MiniGameType;
  options?: string[]; // For multiple choice
}
