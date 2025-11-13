import { useState } from 'react';
import { MoodEntry } from '../types';

interface MoodTrackerProps {
  onAddMood: (mood: MoodEntry['mood'], note?: string) => void;
  recentMoods: MoodEntry[];
}

const MOODS = [
  { value: 'excellent' as const, emoji: '😄', label: 'Excellent', color: 'bg-green-500' },
  { value: 'good' as const, emoji: '🙂', label: 'Good', color: 'bg-blue-500' },
  { value: 'okay' as const, emoji: '😐', label: 'Okay', color: 'bg-yellow-500' },
  { value: 'poor' as const, emoji: '😟', label: 'Poor', color: 'bg-orange-500' },
  { value: 'terrible' as const, emoji: '😢', label: 'Terrible', color: 'bg-red-500' },
];

export const MoodTracker = ({ onAddMood, recentMoods }: MoodTrackerProps) => {
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null);
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    if (!selectedMood) return;

    onAddMood(selectedMood, note.trim() || undefined);
    setShowSuccess(true);
    setSelectedMood(null);
    setNote('');

    setTimeout(() => setShowSuccess(false), 2000);
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const dateObj = new Date(date);

    if (dateObj.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (dateObj.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        How are you feeling?
      </h2>

      {showSuccess && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-lg animate-slide-up">
          ✓ Mood logged successfully!
        </div>
      )}

      {/* Mood Selection */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {MOODS.map((mood) => (
          <button
            key={mood.value}
            onClick={() => setSelectedMood(mood.value)}
            className={`flex flex-col items-center p-4 rounded-lg transition-all ${
              selectedMood === mood.value
                ? `${mood.color} text-white shadow-lg scale-105`
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <span className="text-3xl mb-2">{mood.emoji}</span>
            <span className="text-xs font-medium">{mood.label}</span>
          </button>
        ))}
      </div>

      {/* Optional Note */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Add a note (optional)
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          rows={3}
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!selectedMood}
        className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors font-medium"
      >
        Log Mood
      </button>

      {/* Recent Moods */}
      {recentMoods.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Recent Entries
          </h3>
          <div className="space-y-3">
            {recentMoods.slice(-5).reverse().map((entry) => {
              const moodData = MOODS.find(m => m.value === entry.mood);
              return (
                <div
                  key={entry.id}
                  className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{moodData?.emoji}</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {moodData?.label}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(entry.timestamp)} at {formatTime(entry.timestamp)}
                    </div>
                  </div>
                  {entry.note && (
                    <p className="text-gray-600 dark:text-gray-300 text-sm pl-11">
                      {entry.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
