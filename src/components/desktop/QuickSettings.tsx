import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wifi,
  Volume2,
  Sun,
  Moon,
  Bluetooth,
  Sliders,
  Sparkles,
  Shield,
  Layers,
  Monitor
} from 'lucide-react';
import { OSTheme } from '../../types/os';

interface QuickSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  theme: OSTheme;
  setTheme: (theme: OSTheme) => void;
  isGlassmorphism: boolean;
  setIsGlassmorphism: (val: boolean) => void;
  brightness: number;
  setBrightness: (val: number) => void;
  volume: number;
  setVolume: (val: number) => void;
}

export const QuickSettings: React.FC<QuickSettingsProps> = ({
  isOpen,
  onClose,
  theme,
  setTheme,
  isGlassmorphism,
  setIsGlassmorphism,
  brightness,
  setBrightness,
  volume,
  setVolume,
}) => {
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [btEnabled, setBtEnabled] = useState(true);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.96 }}
        className="fixed bottom-12 sm:bottom-14 right-0 sm:right-3 left-0 sm:left-auto w-full sm:w-80 bg-slate-900/95 sm:bg-slate-900/90 backdrop-blur-3xl border-t sm:border border-white/15 rounded-t-3xl sm:rounded-3xl shadow-2xl z-[8500] p-5 text-white select-none space-y-4"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Quick OS Controls</h3>
          <span className="text-[10px] bg-blue-500/20 border border-blue-400/30 text-blue-300 px-2 py-0.5 rounded-full font-mono">
            Synex Kernel 10.4
          </span>
        </div>

        {/* Toggles Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => setWifiEnabled(!wifiEnabled)}
            className={`p-3 rounded-2xl border text-left transition-all ${
              wifiEnabled
                ? 'bg-blue-600 border-blue-400/50 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            <Wifi className="w-5 h-5 mb-1.5" />
            <div className="text-xs font-bold">Wi-Fi</div>
            <div className="text-[10px] opacity-80">{wifiEnabled ? 'Synex_Enterprise_5G' : 'Off'}</div>
          </button>

          <button
            onClick={() => setBtEnabled(!btEnabled)}
            className={`p-3 rounded-2xl border text-left transition-all ${
              btEnabled
                ? 'bg-blue-600 border-blue-400/50 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            <Bluetooth className="w-5 h-5 mb-1.5" />
            <div className="text-xs font-bold">Bluetooth</div>
            <div className="text-[10px] opacity-80">{btEnabled ? '2 Devices Connected' : 'Off'}</div>
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`p-3 rounded-2xl border text-left transition-all ${
              theme === 'dark'
                ? 'bg-indigo-600 border-indigo-400/50 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-amber-500 border-amber-300/50 text-slate-950 shadow-lg shadow-amber-500/25'
            }`}
          >
            {theme === 'dark' ? <Moon className="w-5 h-5 mb-1.5" /> : <Sun className="w-5 h-5 mb-1.5" />}
            <div className="text-xs font-bold">{theme === 'dark' ? 'Dark Theme' : 'Light Theme'}</div>
            <div className="text-[10px] opacity-80">System Theme</div>
          </button>

          <button
            onClick={() => setIsGlassmorphism(!isGlassmorphism)}
            className={`p-3 rounded-2xl border text-left transition-all ${
              isGlassmorphism
                ? 'bg-purple-600 border-purple-400/50 text-white shadow-lg shadow-purple-500/25'
                : 'bg-slate-800/50 border-slate-700/50 text-slate-400'
            }`}
          >
            <Layers className="w-5 h-5 mb-1.5" />
            <div className="text-xs font-bold">Glassmorphism</div>
            <div className="text-[10px] opacity-80">{isGlassmorphism ? '3D Blur Active' : 'Solid Flat'}</div>
          </button>
        </div>

        {/* Sliders */}
        <div className="space-y-3 bg-slate-800/40 p-3 rounded-2xl border border-slate-700/40">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1.5 text-slate-300"><Sun className="w-3.5 h-3.5 text-amber-400" /> Brightness</span>
              <span className="font-mono text-[11px] text-slate-400">{brightness}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1.5 text-slate-300"><Volume2 className="w-3.5 h-3.5 text-blue-400" /> Volume</span>
              <span className="font-mono text-[11px] text-slate-400">{volume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
