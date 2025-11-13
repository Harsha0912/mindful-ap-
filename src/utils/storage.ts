import { UserStats, MeditationSession, MoodEntry, GratitudeEntry } from '../types';

const STORAGE_KEY = 'mindful-app-data';

const getDefaultStats = (): UserStats => ({
  totalMeditationMinutes: 0,
  totalSessions: 0,
  currentStreak: 0,
  longestStreak: 0,
  moodEntries: [],
  gratitudeEntries: [],
  sessions: []
});

export const loadUserStats = (): UserStats => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getDefaultStats();

    const parsed = JSON.parse(stored);
    // Convert date strings back to Date objects
    return {
      ...parsed,
      sessions: parsed.sessions?.map((s: any) => ({
        ...s,
        completedAt: new Date(s.completedAt)
      })) || [],
      moodEntries: parsed.moodEntries?.map((m: any) => ({
        ...m,
        timestamp: new Date(m.timestamp)
      })) || [],
      gratitudeEntries: parsed.gratitudeEntries?.map((g: any) => ({
        ...g,
        timestamp: new Date(g.timestamp)
      })) || []
    };
  } catch (error) {
    console.error('Error loading user stats:', error);
    return getDefaultStats();
  }
};

export const saveUserStats = (stats: UserStats): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Error saving user stats:', error);
  }
};

export const addMeditationSession = (stats: UserStats, session: MeditationSession): UserStats => {
  const newSessions = [...stats.sessions, session];
  const totalMinutes = stats.totalMeditationMinutes + (session.duration / 60);
  const streak = calculateStreak(newSessions);

  return {
    ...stats,
    sessions: newSessions,
    totalSessions: stats.totalSessions + 1,
    totalMeditationMinutes: totalMinutes,
    currentStreak: streak,
    longestStreak: Math.max(stats.longestStreak, streak)
  };
};

export const addMoodEntry = (stats: UserStats, entry: MoodEntry): UserStats => {
  return {
    ...stats,
    moodEntries: [...stats.moodEntries, entry]
  };
};

export const addGratitudeEntry = (stats: UserStats, entry: GratitudeEntry): UserStats => {
  return {
    ...stats,
    gratitudeEntries: [...stats.gratitudeEntries, entry]
  };
};

const calculateStreak = (sessions: MeditationSession[]): number => {
  if (sessions.length === 0) return 0;

  const sortedSessions = [...sessions].sort((a, b) =>
    b.completedAt.getTime() - a.completedAt.getTime()
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const mostRecent = new Date(sortedSessions[0].completedAt);
  mostRecent.setHours(0, 0, 0, 0);

  // Check if most recent session is today or yesterday
  const daysDiff = Math.floor((today.getTime() - mostRecent.getTime()) / (1000 * 60 * 60 * 24));
  if (daysDiff > 1) return 0;

  let streak = 1;
  let currentDate = new Date(mostRecent);

  for (let i = 1; i < sortedSessions.length; i++) {
    const sessionDate = new Date(sortedSessions[i].completedAt);
    sessionDate.setHours(0, 0, 0, 0);

    currentDate.setDate(currentDate.getDate() - 1);

    if (sessionDate.getTime() === currentDate.getTime()) {
      streak++;
    } else if (sessionDate.getTime() < currentDate.getTime()) {
      break;
    }
  }

  return streak;
};
