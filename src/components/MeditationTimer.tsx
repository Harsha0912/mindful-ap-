import { useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';

interface MeditationTimerProps {
  onComplete: (duration: number) => void;
}

const PRESETS = [
  { label: '5 min', value: 300 },
  { label: '10 min', value: 600 },
  { label: '15 min', value: 900 },
  { label: '20 min', value: 1200 },
];

export const MeditationTimer = ({ onComplete }: MeditationTimerProps) => {
  const [selectedDuration, setSelectedDuration] = useState(300);
  const { timeLeft, isRunning, isComplete, start, pause, reset, formatTime, progress } = useTimer(selectedDuration);

  const handlePresetClick = (duration: number) => {
    setSelectedDuration(duration);
    reset(duration);
  };

  const handleComplete = () => {
    onComplete(selectedDuration);
    reset(selectedDuration);
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center p-8 animate-fade-in">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
          Well Done!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 text-center">
          You completed your meditation session
        </p>
        <button
          onClick={handleComplete}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white">
        Meditation Timer
      </h2>

      {/* Presets */}
      {!isRunning && timeLeft === selectedDuration && (
        <div className="flex gap-3 mb-8 flex-wrap justify-center">
          {PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => handlePresetClick(preset.value)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedDuration === preset.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      {/* Timer Display */}
      <div className="relative mb-8">
        <svg className="w-64 h-64 transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={2 * Math.PI * 120}
            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
            className="text-primary-600 transition-all duration-1000 ease-linear"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-bold text-gray-800 dark:text-white">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        <button
          onClick={isRunning ? pause : start}
          className="p-4 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors shadow-lg"
          aria-label={isRunning ? 'Pause' : 'Start'}
        >
          {isRunning ? <Pause size={32} /> : <Play size={32} />}
        </button>
        <button
          onClick={() => reset(selectedDuration)}
          className="p-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors shadow-lg"
          aria-label="Reset"
        >
          <RotateCcw size={32} />
        </button>
      </div>

      {/* Instruction */}
      {!isRunning && (
        <p className="mt-8 text-gray-600 dark:text-gray-400 text-center max-w-md">
          Find a comfortable position, close your eyes, and focus on your breath.
          Let thoughts come and go without judgment.
        </p>
      )}
    </div>
  );
};
