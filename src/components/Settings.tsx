import React from 'react';
import { Settings as SettingsIcon, X } from 'lucide-react';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  settings: {
    work: number;
    shortBreak: number;
    longBreak: number;
    longBreakInterval: number;
  };
  onSave: (newSettings: any) => void;
}

export const Settings: React.FC<SettingsProps> = ({ isOpen, onClose, settings, onSave }) => {
  const [localSettings, setLocalSettings] = React.useState({
    work: settings.work / 60,
    shortBreak: settings.shortBreak / 60,
    longBreak: settings.longBreak / 60,
    longBreakInterval: settings.longBreakInterval,
  });

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      work: localSettings.work * 60,
      shortBreak: localSettings.shortBreak * 60,
      longBreak: localSettings.longBreak * 60,
      longBreakInterval: localSettings.longBreakInterval,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <SettingsIcon className="w-8 h-8" />
            Settings
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close settings"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xl font-medium text-gray-300 mb-2">Focus Duration (minutes)</label>
            <input 
              type="number" 
              value={localSettings.work}
              onChange={(e) => setLocalSettings({...localSettings, work: Number(e.target.value)})}
              className="w-full bg-gray-800 border-2 border-gray-700 rounded-xl p-4 text-2xl text-white focus:border-green-500 focus:outline-none"
              min="1"
              max="120"
            />
          </div>
          
          <div>
            <label className="block text-xl font-medium text-gray-300 mb-2">Short Break (minutes)</label>
            <input 
              type="number" 
              value={localSettings.shortBreak}
              onChange={(e) => setLocalSettings({...localSettings, shortBreak: Number(e.target.value)})}
              className="w-full bg-gray-800 border-2 border-gray-700 rounded-xl p-4 text-2xl text-white focus:border-blue-500 focus:outline-none"
              min="1"
              max="60"
            />
          </div>

          <div>
            <label className="block text-xl font-medium text-gray-300 mb-2">Long Break (minutes)</label>
            <input 
              type="number" 
              value={localSettings.longBreak}
              onChange={(e) => setLocalSettings({...localSettings, longBreak: Number(e.target.value)})}
              className="w-full bg-gray-800 border-2 border-gray-700 rounded-xl p-4 text-2xl text-white focus:border-purple-500 focus:outline-none"
              min="1"
              max="60"
            />
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-white text-black text-2xl font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-8 focus:outline-none focus:ring-4 focus:ring-green-500"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};
