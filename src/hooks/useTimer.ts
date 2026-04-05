import { useState, useEffect, useCallback } from 'react';
import { playStartSound, playPauseSound, playCompleteSound, speak } from '../utils/audio';
import confetti from 'canvas-confetti';

export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

interface TimerSettings {
  work: number;
  shortBreak: number;
  longBreak: number;
  longBreakInterval: number;
}

export const useTimer = () => {
  const [settings, setSettings] = useState<TimerSettings>({
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
    longBreakInterval: 4,
  });

  const [timeLeft, setTimeLeft] = useState(settings.work);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<TimerMode>('work');
  const [pomodorosCompleted, setPomodorosCompleted] = useState(0);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(settings[newMode]);
    setIsActive(false);
    
    let announcement = "";
    if (newMode === 'work') announcement = "Time to focus.";
    else if (newMode === 'shortBreak') announcement = "Short break time. Rest your eyes.";
    else if (newMode === 'longBreak') announcement = "Long break time. Great job!";
    
    speak(announcement);
  }, [settings]);

  const toggleTimer = () => {
    if (isActive) {
      playPauseSound();
      speak("Timer paused");
    } else {
      playStartSound();
      speak(mode === 'work' ? "Focus started" : "Break started");
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(settings[mode]);
    speak("Timer reset");
  };

  const handleComplete = useCallback(() => {
    playCompleteSound();
    setIsActive(false);

    if (mode === 'work') {
      const newCompleted = pomodorosCompleted + 1;
      setPomodorosCompleted(newCompleted);
      
      // Gamification logic
      const newXp = xp + 100;
      setXp(newXp);
      if (newXp >= level * 300) {
        setLevel(l => l + 1);
        speak(`Level up! You are now level ${level + 1}`);
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#00FF00', '#FFFF00', '#FF00FF']
        });
      } else {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      }

      if (newCompleted % settings.longBreakInterval === 0) {
        switchMode('longBreak');
      } else {
        switchMode('shortBreak');
      }
    } else {
      switchMode('work');
    }
  }, [mode, pomodorosCompleted, settings.longBreakInterval, switchMode, xp, level]);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, handleComplete]);

  // Update time left if settings change and timer is not active
  useEffect(() => {
    if (!isActive) {
      setTimeLeft(settings[mode]);
    }
  }, [settings, mode, isActive]);

  return {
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
  };
};
