export interface MeditationSession {
  id: string;
  duration: number; // in seconds
  completedAt: Date;
  type: 'meditation' | 'breathing';
}

export interface MoodEntry {
  id: string;
  mood: 'excellent' | 'good' | 'okay' | 'poor' | 'terrible';
  note?: string;
  timestamp: Date;
}

export interface GratitudeEntry {
  id: string;
  content: string;
  timestamp: Date;
}

export interface BreathingPattern {
  name: string;
  description: string;
  inhale: number;
  hold1?: number;
  exhale: number;
  hold2?: number;
  cycles: number;
}

export interface UserStats {
  totalMeditationMinutes: number;
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
  moodEntries: MoodEntry[];
  gratitudeEntries: GratitudeEntry[];
  sessions: MeditationSession[];
}

export type Theme = 'light' | 'dark';

export type View = 'home' | 'meditation' | 'breathing' | 'mood' | 'gratitude' | 'stats';
