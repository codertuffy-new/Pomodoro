import React from 'react';
import { motion } from 'motion/react';

interface TimerDisplayProps {
  timeLeft: number;
  mode: 'work' | 'shortBreak' | 'longBreak';
  totalTime: number;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, mode, totalTime }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  const colors = {
    work: 'text-green-400 border-green-400',
    shortBreak: 'text-blue-400 border-blue-400',
    longBreak: 'text-purple-400 border-purple-400',
  };

  const bgColors = {
    work: 'bg-green-400',
    shortBreak: 'bg-blue-400',
    longBreak: 'bg-purple-400',
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-md mx-auto aspect-square">
      {/* Circular Progress */}
      <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
        <circle
          className="text-gray-800 stroke-current"
          strokeWidth="4"
          cx="50"
          cy="50"
          r="48"
          fill="transparent"
        />
        <motion.circle
          className={`${colors[mode].split(' ')[0]} stroke-current`}
          strokeWidth="4"
          strokeLinecap="round"
          cx="50"
          cy="50"
          r="48"
          fill="transparent"
          initial={{ strokeDasharray: "301.59", strokeDashoffset: "301.59" }}
          animate={{ strokeDashoffset: 301.59 - (301.59 * progress) / 100 }}
          transition={{ duration: 1, ease: "linear" }}
        />
      </svg>

      <div className="z-10 flex flex-col items-center">
        <motion.h2 
          key={mode}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-3xl sm:text-5xl font-bold uppercase tracking-widest mb-4 ${colors[mode].split(' ')[0]}`}
        >
          {mode === 'work' ? 'Focus' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
        </motion.h2>
        
        <div 
          className="text-7xl sm:text-9xl font-mono font-bold text-white tracking-tighter tabular-nums"
          aria-label={`${minutes} minutes and ${seconds} seconds remaining`}
          role="timer"
        >
          {formattedTime}
        </div>
      </div>
    </div>
  );
};
