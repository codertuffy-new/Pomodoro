import React from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { motion } from 'motion/react';

interface ControlsProps {
  isActive: boolean;
  toggleTimer: () => void;
  resetTimer: () => void;
  skipTimer: () => void;
  mode: 'work' | 'shortBreak' | 'longBreak';
}

export const Controls: React.FC<ControlsProps> = ({ isActive, toggleTimer, resetTimer, skipTimer, mode }) => {
  const buttonColors = {
    work: 'bg-green-500 hover:bg-green-400 text-black',
    shortBreak: 'bg-blue-500 hover:bg-blue-400 text-black',
    longBreak: 'bg-purple-500 hover:bg-purple-400 text-black',
  };

  return (
    <div className="flex items-center justify-center gap-6 mt-12">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={resetTimer}
        className="p-4 sm:p-6 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors focus:outline-none focus:ring-4 focus:ring-white"
        aria-label="Reset Timer"
      >
        <RotateCcw className="w-8 h-8 sm:w-10 sm:h-10" />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleTimer}
        className={`p-6 sm:p-8 rounded-full transition-colors focus:outline-none focus:ring-4 focus:ring-white ${buttonColors[mode]}`}
        aria-label={isActive ? "Pause Timer" : "Start Timer"}
      >
        {isActive ? (
          <Pause className="w-12 h-12 sm:w-16 sm:h-16 fill-current" />
        ) : (
          <Play className="w-12 h-12 sm:w-16 sm:h-16 fill-current ml-2" />
        )}
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={skipTimer}
        className="p-4 sm:p-6 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors focus:outline-none focus:ring-4 focus:ring-white"
        aria-label="Skip to next phase"
      >
        <SkipForward className="w-8 h-8 sm:w-10 sm:h-10" />
      </motion.button>
    </div>
  );
};
