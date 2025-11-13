import { useState, useEffect } from 'react';
import { Home as HomeIcon, X } from 'lucide-react';
import { Home } from './components/Home';
import { MeditationTimer } from './components/MeditationTimer';
import { BreathingExercise } from './components/BreathingExercise';
import { MoodTracker } from './components/MoodTracker';
import { GratitudeJournal } from './components/GratitudeJournal';
import { ProgressStats } from './components/ProgressStats';
import { ThemeToggle } from './components/ThemeToggle';
import { View, Theme, UserStats, MeditationSession, MoodEntry, GratitudeEntry } from './types';
import { loadUserStats, saveUserStats, addMeditationSession, addMoodEntry, addGratitudeEntry } from './utils/storage';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [theme, setTheme] = useLocalStorage<Theme>('mindful-theme', 'light');
  const [stats, setStats] = useState<UserStats>(loadUserStats());

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    saveUserStats(stats);
  }, [stats]);

  const handleToggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleMeditationComplete = (duration: number) => {
    const session: MeditationSession = {
      id: Date.now().toString(),
      duration,
      completedAt: new Date(),
      type: 'meditation'
    };
    setStats(prevStats => addMeditationSession(prevStats, session));
  };

  const handleBreathingComplete = (duration: number) => {
    const session: MeditationSession = {
      id: Date.now().toString(),
      duration,
      completedAt: new Date(),
      type: 'breathing'
    };
    setStats(prevStats => addMeditationSession(prevStats, session));
  };

  const handleAddMood = (mood: MoodEntry['mood'], note?: string) => {
    const entry: MoodEntry = {
      id: Date.now().toString(),
      mood,
      note,
      timestamp: new Date()
    };
    setStats(prevStats => addMoodEntry(prevStats, entry));
  };

  const handleAddGratitude = (content: string) => {
    const entry: GratitudeEntry = {
      id: Date.now().toString(),
      content,
      timestamp: new Date()
    };
    setStats(prevStats => addGratitudeEntry(prevStats, entry));
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home stats={stats} onNavigate={setCurrentView} />;
      case 'meditation':
        return <MeditationTimer onComplete={handleMeditationComplete} />;
      case 'breathing':
        return <BreathingExercise onComplete={handleBreathingComplete} />;
      case 'mood':
        return <MoodTracker onAddMood={handleAddMood} recentMoods={stats.moodEntries} />;
      case 'gratitude':
        return <GratitudeJournal onAddEntry={handleAddGratitude} entries={stats.gratitudeEntries} />;
      case 'stats':
        return <ProgressStats stats={stats} />;
      default:
        return <Home stats={stats} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentView('home')}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🧘</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  Mindful
                </span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {currentView !== 'home' && (
                <button
                  onClick={() => setCurrentView('home')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <HomeIcon size={18} />
                  <span className="hidden sm:inline">Home</span>
                </button>
              )}
              <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-8">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-600 dark:text-gray-400 text-sm border-t border-gray-200 dark:border-gray-800">
        <p>Take care of your mind, it's the only one you have 💙</p>
      </footer>
    </div>
  );
}

export default App;
