import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { getDailyQuote, getRandomQuote } from '../utils/quotes';

export const DailyQuote = () => {
  const [quote, setQuote] = useState(getDailyQuote());

  const handleRefresh = () => {
    setQuote(getRandomQuote());
  };

  return (
    <div className="p-6 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg border border-primary-100 dark:border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Daily Inspiration
        </h3>
        <button
          onClick={handleRefresh}
          className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Get new quote"
        >
          <RefreshCw size={18} className="text-gray-600 dark:text-gray-400" />
        </button>
      </div>
      <blockquote className="mb-3">
        <p className="text-gray-700 dark:text-gray-200 italic text-lg leading-relaxed">
          "{quote.text}"
        </p>
      </blockquote>
      <p className="text-right text-gray-600 dark:text-gray-400 font-medium">
        — {quote.author}
      </p>
    </div>
  );
};
