export const playBeep = (frequency = 440, duration = 200, volume = 0.5) => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const audioCtx = new AudioContext();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    
    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration / 1000);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration / 1000);
  } catch (e) {
    console.error("Audio play failed", e);
  }
};

export const speak = (text: string) => {
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9; // Slightly slower for better comprehension
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }
};

export const playStartSound = () => {
  playBeep(660, 150, 0.5);
  setTimeout(() => playBeep(880, 200, 0.5), 150);
};

export const playPauseSound = () => {
  playBeep(440, 150, 0.5);
  setTimeout(() => playBeep(330, 200, 0.5), 150);
};

export const playCompleteSound = () => {
  playBeep(523.25, 150); // C5
  setTimeout(() => playBeep(659.25, 150), 150); // E5
  setTimeout(() => playBeep(783.99, 150), 300); // G5
  setTimeout(() => playBeep(1046.50, 400), 450); // C6
};
