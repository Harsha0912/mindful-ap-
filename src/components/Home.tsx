import { View, UserStats } from '../types';
import { Clock, Wind, Heart, Smile, TrendingUp } from 'lucide-react';
import { DailyQuote } from './DailyQuote';

interface HomeProps {
  stats: UserStats;
  onNavigate: (view: View) => void;
}

export const Home = ({ stats, onNavigate }: HomeProps) => {
  const features = [
    {
      icon: Clock,
      title: 'Meditation Timer',
      description: 'Timed meditation sessions with customizable durations',
      view: 'meditation' as View,
      color: 'bg-blue-500'
    },
    {
      icon: Wind,
      title: 'Breathing Exercises',
      description: 'Guided breathing patterns for relaxation and focus',
      view: 'breathing' as View,
      color: 'bg-teal-500'
    },
    {
      icon: Smile,
      title: 'Mood Tracker',
      description: 'Log and monitor your emotional well-being',
      view: 'mood' as View,
      color: 'bg-yellow-500'
    },
    {
      icon: Heart,
      title: 'Gratitude Journal',
      description: 'Cultivate appreciation and positive thinking',
      view: 'gratitude' as View,
      color: 'bg-pink-500'
    },
    {
      icon: TrendingUp,
      title: 'Progress & Stats',
      description: 'Track your mindfulness journey and achievements',
      view: 'stats' as View,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to Mindful
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Your personal companion for mindfulness, meditation, and mental well-being
        </p>
      </div>

      {/* Stats Summary */}
      {stats.totalSessions > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg text-center border border-blue-200 dark:border-blue-800">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {Math.round(stats.totalMeditationMinutes)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Minutes</div>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 rounded-lg text-center border border-orange-200 dark:border-orange-800">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
              {stats.currentStreak}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg text-center border border-green-200 dark:border-green-800">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">
              {stats.totalSessions}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Sessions</div>
          </div>
        </div>
      )}

      {/* Daily Quote */}
      <div className="mb-12 max-w-2xl mx-auto">
        <DailyQuote />
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <button
            key={index}
            onClick={() => onNavigate(feature.view)}
            className="group p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-left"
          >
            <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <feature.icon className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {feature.description}
            </p>
          </button>
        ))}
      </div>

      {/* Getting Started */}
      {stats.totalSessions === 0 && (
        <div className="mt-12 text-center max-w-2xl mx-auto p-8 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-xl border border-primary-100 dark:border-gray-700">
          <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
            Start Your Mindfulness Journey
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Begin with a short meditation session or explore breathing exercises to experience the benefits of mindfulness.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => onNavigate('meditation')}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Start Meditation
            </button>
            <button
              onClick={() => onNavigate('breathing')}
              className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium"
            >
              Try Breathing Exercise
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
