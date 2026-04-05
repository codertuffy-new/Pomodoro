/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useTimer } from './hooks/useTimer';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { Gamification } from './components/Gamification';
import { Settings } from './components/Settings';
import { Chatbot } from './components/Chatbot';
import { Settings as SettingsIcon, Eye } from 'lucide-react';

export default function App() {
  const {
    timeLeft,
    isActive,
    mode,
    settings,
    pomodorosCompleted,
    level,
    xp,
    toggleTimer,
    resetTimer,
    switchMode,
    setSettings,
  } = useTimer();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSkip = () => {
    if (mode === 'work') {
      if ((pomodorosCompleted + 1) % settings.longBreakInterval === 0) {
        switchMode('longBreak');
      } else {
        switchMode('shortBreak');
      }
    } else {
      switchMode('work');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-500/30 flex flex-col font-sans">
      {/* Header */}
      <header className="p-6 flex justify-between items-center max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="bg-green-500 p-2 rounded-xl">
            <Eye className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">FocusSight</h1>
        </div>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="p-3 bg-gray-900 hover:bg-gray-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Open Settings"
        >
          <SettingsIcon className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-5xl mx-auto">
        <TimerDisplay 
          timeLeft={timeLeft} 
          mode={mode} 
          totalTime={settings[mode]} 
        />
        
        <Controls 
          isActive={isActive} 
          toggleTimer={toggleTimer} 
          resetTimer={resetTimer}
          skipTimer={handleSkip}
          mode={mode}
        />

        <Gamification 
          level={level} 
          xp={xp} 
          pomodorosCompleted={pomodorosCompleted} 
        />
      </main>

      <Settings 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onSave={setSettings}
      />

      <Chatbot />
    </div>
  );
}
