import { useState } from 'react';
import { Heart } from 'lucide-react';
import { GratitudeEntry } from '../types';

interface GratitudeJournalProps {
  onAddEntry: (content: string) => void;
  entries: GratitudeEntry[];
}

export const GratitudeJournal = ({ onAddEntry, entries }: GratitudeJournalProps) => {
  const [content, setContent] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    onAddEntry(content.trim());
    setContent('');
    setShowSuccess(true);

    setTimeout(() => setShowSuccess(false), 2000);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const prompts = [
    "What made you smile today?",
    "Who are you thankful for?",
    "What's something beautiful you noticed?",
    "What challenge helped you grow?",
    "What comfort are you grateful for?"
  ];

  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Heart className="text-pink-500" size={32} />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Gratitude Journal
        </h2>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Taking time to appreciate the good things in life can improve your mood and overall well-being.
      </p>

      {showSuccess && (
        <div className="mb-6 p-4 bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-100 rounded-lg animate-slide-up">
          ✓ Gratitude entry saved!
        </div>
      )}

      {/* Entry Form */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {randomPrompt}
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="I'm grateful for..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
            rows={4}
          />
        </div>
        <button
          type="submit"
          disabled={!content.trim()}
          className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors font-medium"
        >
          Save Entry
        </button>
      </form>

      {/* Entries List */}
      {entries.length > 0 ? (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Your Gratitude Entries ({entries.length})
          </h3>
          <div className="space-y-4">
            {entries.slice().reverse().map((entry) => (
              <div
                key={entry.id}
                className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg border border-pink-100 dark:border-gray-700"
              >
                <div className="flex items-start gap-3">
                  <Heart className="text-pink-400 flex-shrink-0 mt-1" size={20} />
                  <div className="flex-1">
                    <p className="text-gray-800 dark:text-white mb-2">
                      {entry.content}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(entry.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <Heart className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={48} />
          <p className="text-gray-500 dark:text-gray-400">
            Start your gratitude practice by adding your first entry
          </p>
        </div>
      )}
    </div>
  );
};
