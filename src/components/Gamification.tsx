import React from 'react';
import { Trophy, Star, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface GamificationProps {
  level: number;
  xp: number;
  pomodorosCompleted: number;
}

export const Gamification: React.FC<GamificationProps> = ({ level, xp, pomodorosCompleted }) => {
  const nextLevelXp = level * 300;
  const progress = (xp / nextLevelXp) * 100;

  return (
    <div className="w-full max-w-md mx-auto mt-12 bg-gray-900 p-6 rounded-3xl border border-gray-800">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-yellow-500/20 rounded-2xl">
            <Trophy className="w-8 h-8 text-yellow-500" />
          </div>
          <div>
            <h3 className="text-gray-400 text-sm sm:text-base font-medium uppercase tracking-wider">Focus Level</h3>
            <div className="text-3xl sm:text-4xl font-bold text-white">{level}</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 text-right">
          <div>
            <h3 className="text-gray-400 text-sm sm:text-base font-medium uppercase tracking-wider">Completed</h3>
            <div className="text-3xl sm:text-4xl font-bold text-white">{pomodorosCompleted}</div>
          </div>
          <div className="p-3 bg-green-500/20 rounded-2xl">
            <Target className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm sm:text-base font-medium">
          <span className="text-gray-400 flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            {xp} XP
          </span>
          <span className="text-gray-500">{nextLevelXp} XP to next level</span>
        </div>
        <div className="h-4 sm:h-6 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
};
