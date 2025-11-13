import { useState, useEffect } from 'react';
import { BreathingPattern } from '../types';

const BREATHING_PATTERNS: BreathingPattern[] = [
  {
    name: 'Box Breathing',
    description: 'Used by Navy SEALs for stress relief and focus',
    inhale: 4,
    hold1: 4,
    exhale: 4,
    hold2: 4,
    cycles: 4
  },
  {
    name: '4-7-8 Breathing',
    description: 'Great for relaxation and falling asleep',
    inhale: 4,
    hold1: 7,
    exhale: 8,
    cycles: 4
  },
  {
    name: 'Calm Breathing',
    description: 'Simple and effective for quick relaxation',
    inhale: 4,
    exhale: 6,
    cycles: 5
  },
  {
    name: 'Energizing Breath',
    description: 'Boost your energy and alertness',
    inhale: 3,
    hold1: 3,
    exhale: 3,
    cycles: 6
  }
];

interface BreathingExerciseProps {
  onComplete: (duration: number) => void;
}

export const BreathingExercise = ({ onComplete }: BreathingExerciseProps) => {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern>(BREATHING_PATTERNS[0]);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>('inhale');
  const [countdown, setCountdown] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) return;

    if (currentCycle > selectedPattern.cycles) {
      handleComplete();
      return;
    }

    const getCurrentPhaseDuration = () => {
      switch (phase) {
        case 'inhale': return selectedPattern.inhale;
        case 'hold1': return selectedPattern.hold1 || 0;
        case 'exhale': return selectedPattern.exhale;
        case 'hold2': return selectedPattern.hold2 || 0;
      }
    };

    const duration = getCurrentPhaseDuration();

    if (duration === 0) {
      // Skip to next phase if current phase has 0 duration
      moveToNextPhase();
      return;
    }

    setCountdown(duration);

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          moveToNextPhase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase, currentCycle, selectedPattern]);

  const moveToNextPhase = () => {
    const phases: Array<'inhale' | 'hold1' | 'exhale' | 'hold2'> = ['inhale', 'hold1', 'exhale', 'hold2'];
    const currentIndex = phases.indexOf(phase);

    // Find next non-zero phase
    let nextIndex = (currentIndex + 1) % 4;
    let nextPhase = phases[nextIndex];

    // Skip phases with 0 duration
    while (nextIndex !== currentIndex) {
      const phaseDuration =
        nextPhase === 'inhale' ? selectedPattern.inhale :
        nextPhase === 'hold1' ? selectedPattern.hold1 || 0 :
        nextPhase === 'exhale' ? selectedPattern.exhale :
        selectedPattern.hold2 || 0;

      if (phaseDuration > 0 || nextPhase === 'inhale') break;

      nextIndex = (nextIndex + 1) % 4;
      nextPhase = phases[nextIndex];
    }

    if (nextPhase === 'inhale' && currentIndex !== 0) {
      setCurrentCycle(c => c + 1);
    }

    setPhase(nextPhase);
  };

  const handleStart = () => {
    setIsActive(true);
    setPhase('inhale');
    setCurrentCycle(1);
    setStartTime(Date.now());
  };

  const handleStop = () => {
    setIsActive(false);
    setPhase('inhale');
    setCountdown(0);
    setCurrentCycle(1);
  };

  const handleComplete = () => {
    const duration = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
    onComplete(duration);
    handleStop();
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold1': return 'Hold';
      case 'exhale': return 'Breathe Out';
      case 'hold2': return 'Hold';
    }
  };

  const getCircleScale = () => {
    switch (phase) {
      case 'inhale': return 'scale-150';
      case 'exhale': return 'scale-75';
      default: return 'scale-100';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white">
        Breathing Exercise
      </h2>

      {!isActive ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 w-full max-w-2xl">
            {BREATHING_PATTERNS.map((pattern) => (
              <button
                key={pattern.name}
                onClick={() => setSelectedPattern(pattern)}
                className={`p-4 rounded-lg text-left transition-all ${
                  selectedPattern.name === pattern.name
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <h3 className="font-bold mb-1">{pattern.name}</h3>
                <p className={`text-sm ${
                  selectedPattern.name === pattern.name
                    ? 'text-primary-100'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {pattern.description}
                </p>
                <p className={`text-xs mt-2 ${
                  selectedPattern.name === pattern.name
                    ? 'text-primary-200'
                    : 'text-gray-500 dark:text-gray-500'
                }`}>
                  {pattern.cycles} cycles • {pattern.inhale}
                  {pattern.hold1 ? `-${pattern.hold1}` : ''}-{pattern.exhale}
                  {pattern.hold2 ? `-${pattern.hold2}` : ''} pattern
                </p>
              </button>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-lg font-semibold"
          >
            Start Exercise
          </button>
        </>
      ) : (
        <>
          <div className="mb-4 text-gray-600 dark:text-gray-400">
            Cycle {currentCycle} of {selectedPattern.cycles}
          </div>

          <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
            <div
              className={`w-48 h-48 rounded-full bg-primary-500 transition-transform duration-[4000ms] ease-in-out ${getCircleScale()}`}
              style={{
                transitionDuration: `${
                  phase === 'inhale' ? selectedPattern.inhale :
                  phase === 'hold1' ? selectedPattern.hold1 || 0 :
                  phase === 'exhale' ? selectedPattern.exhale :
                  selectedPattern.hold2 || 0
                }000ms`
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white mb-2">
                {getPhaseText()}
              </span>
              <span className="text-5xl font-bold text-white">
                {countdown}
              </span>
            </div>
          </div>

          <button
            onClick={handleStop}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Stop Exercise
          </button>
        </>
      )}
    </div>
  );
};
