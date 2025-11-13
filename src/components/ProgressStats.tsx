import { UserStats } from '../types';
import { Clock, TrendingUp, Flame, Award } from 'lucide-react';

interface ProgressStatsProps {
  stats: UserStats;
}

export const ProgressStats = ({ stats }: ProgressStatsProps) => {
  const getMoodDistribution = () => {
    const distribution: Record<string, number> = {
      excellent: 0,
      good: 0,
      okay: 0,
      poor: 0,
      terrible: 0
    };

    stats.moodEntries.forEach(entry => {
      distribution[entry.mood]++;
    });

    return distribution;
  };

  const getRecentActivity = () => {
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);

    return stats.sessions.filter(
      session => new Date(session.completedAt) >= last7Days
    ).length;
  };

  const moodDist = getMoodDistribution();
  const recentSessions = getRecentActivity();
  const avgSessionLength = stats.totalSessions > 0
    ? Math.round(stats.totalMeditationMinutes / stats.totalSessions)
    : 0;

  const statCards = [
    {
      icon: Clock,
      label: 'Total Minutes',
      value: Math.round(stats.totalMeditationMinutes),
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: TrendingUp,
      label: 'Total Sessions',
      value: stats.totalSessions,
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: Flame,
      label: 'Current Streak',
      value: `${stats.currentStreak} days`,
      color: 'text-orange-500',
      bg: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      icon: Award,
      label: 'Longest Streak',
      value: `${stats.longestStreak} days`,
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white">
        Your Progress
      </h2>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bg} p-6 rounded-lg border border-gray-200 dark:border-gray-700`}
          >
            <stat.icon className={`${stat.color} mb-3`} size={32} />
            <div className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Recent Activity
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Last 7 days</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {recentSessions} sessions
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Avg. session</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {avgSessionLength} min
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Gratitude entries</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {stats.gratitudeEntries.length}
              </span>
            </div>
          </div>
        </div>

        {/* Mood Overview */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Mood Distribution
          </h3>
          {stats.moodEntries.length > 0 ? (
            <div className="space-y-2">
              {Object.entries(moodDist).map(([mood, count]) => {
                const percentage = stats.moodEntries.length > 0
                  ? Math.round((count / stats.moodEntries.length) * 100)
                  : 0;

                const moodEmoji = {
                  excellent: '😄',
                  good: '🙂',
                  okay: '😐',
                  poor: '😟',
                  terrible: '😢'
                }[mood];

                return (
                  <div key={mood}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400 capitalize">
                        {moodEmoji} {mood}
                      </span>
                      <span className="text-gray-800 dark:text-white font-medium">
                        {percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              No mood entries yet. Start tracking your mood to see insights here.
            </p>
          )}
        </div>
      </div>

      {/* Achievements */}
      {(stats.totalSessions >= 10 || stats.longestStreak >= 7 || stats.gratitudeEntries.length >= 10) && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
            <Award className="text-yellow-500" />
            Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.totalSessions >= 10 && (
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg">
                <span className="text-2xl">🎯</span>
                <div>
                  <div className="font-semibold text-gray-800 dark:text-white">
                    Dedicated Practitioner
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    10+ meditation sessions
                  </div>
                </div>
              </div>
            )}
            {stats.longestStreak >= 7 && (
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg">
                <span className="text-2xl">🔥</span>
                <div>
                  <div className="font-semibold text-gray-800 dark:text-white">
                    Week Warrior
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    7-day streak achieved
                  </div>
                </div>
              </div>
            )}
            {stats.gratitudeEntries.length >= 10 && (
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg">
                <span className="text-2xl">💝</span>
                <div>
                  <div className="font-semibold text-gray-800 dark:text-white">
                    Gratitude Master
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    10+ gratitude entries
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
