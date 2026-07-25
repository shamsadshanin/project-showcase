import React, { useState } from 'react';
import { Settings, Shield, User, Image, Moon, Sun, Layers, Check, RotateCcw, AlertTriangle } from 'lucide-react';
import { OSTheme, UserProfile } from '../../types/os';
import { db, collection, getDocs, deleteDoc, doc } from '../../lib/firebase';

interface SystemSettingsAppProps {
  theme: OSTheme;
  setTheme: (t: OSTheme) => void;
  wallpaper: string;
  setWallpaper: (w: string) => void;
  user: UserProfile;
  setBootState?: (state: any) => void;
}

export const SystemSettingsApp: React.FC<SystemSettingsAppProps> = ({
  theme,
  setTheme,
  wallpaper,
  setWallpaper,
  user,
  setBootState,
}) => {
  const [isResetting, setIsResetting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  const wallpapers = [
    { name: 'Cybernetic Geometry', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80' },
    { name: 'Aurora Borealis Glow', url: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=2000&q=80' },
    { name: 'Minimalist Dark Obsidian', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=2000&q=80' },
    { name: 'Deep Space Galaxy', url: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=2000&q=80' },
  ];

  const handleFullReset = async () => {
    if (!isConfirming) {
      setIsConfirming(true);
      return;
    }

    setIsResetting(true);
    setResetError(null);
    try {
      // 1. Clear Firestore Instances
      const instancesSnap = await getDocs(collection(db, 'instances'));
      const deletePromises = instancesSnap.docs.map(d => deleteDoc(doc(db, 'instances', d.id)));
      
      // 2. Clear Settings (Optional, catch if missing)
      try {
        const settingsSnap = await getDocs(collection(db, 'settings'));
        const settingsDeletePromises = settingsSnap.docs.map(d => deleteDoc(doc(db, 'settings', d.id)));
        await Promise.all(settingsDeletePromises);
      } catch (e) {
        console.warn("Settings collection cleanup skipped (possibly missing)");
      }

      await Promise.all(deletePromises);

      // 3. Clear Local Storage
      localStorage.clear();

      // 4. Restart
      if (setBootState) setBootState('RESTART');
      setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
      console.error("Reset failed:", error);
      setResetError("Reset failed. Please check network connectivity.");
      setIsResetting(false);
      setIsConfirming(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">System Settings & RBAC</h1>
            <p className="text-[11px] text-slate-400">Configure OS Wallpapers, Themes, and User Security</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar max-w-4xl mx-auto w-full pb-12">
        {/* User Account Details */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4 text-blue-400" /> User Profile & Enterprise Security
          </h3>
          <div className="flex items-center gap-4">
            <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover border-2 border-blue-500/50" />
            <div>
              <h2 className="text-base font-bold text-white">{user.name}</h2>
              <p className="text-xs text-blue-400 font-medium">{user.role} • {user.department}</p>
              <p className="text-[11px] text-slate-400 mt-1">{user.organization} ({user.email})</p>
            </div>
          </div>
        </div>

        {/* Wallpaper Picker */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Image className="w-4 h-4 text-purple-400" /> Desktop Wallpaper
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {wallpapers.map((w) => (
              <div
                key={w.name}
                onClick={() => setWallpaper(w.url)}
                className={`relative rounded-xl overflow-hidden h-24 border cursor-pointer transition-all ${
                  wallpaper === w.url ? 'border-blue-500 ring-2 ring-blue-500/50' : 'border-slate-800 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={w.url} alt={w.name} className="w-full h-full object-cover" />
                {wallpaper === w.url && (
                  <div className="absolute top-2 right-2 p-1 rounded-full bg-blue-600 text-white">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* System Recovery */}
        <div className="p-5 rounded-2xl bg-red-950/20 border border-red-500/20 space-y-4">
          <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> System Recovery & Reset
          </h3>

          {resetError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-bold">
              {resetError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-red-950/30 border border-red-500/20">
            <div>
              <h4 className="text-sm font-bold text-white">Full System Format</h4>
              <p className="text-[10px] text-slate-400 mt-1">Clears all installation data, license keys, and industry packs. SynexOS will reboot into the Setup Wizard.</p>
            </div>
            
            <div className="flex items-center gap-2">
              {isConfirming && !isResetting && (
                <button 
                  onClick={() => setIsConfirming(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
                >
                  Cancel
                </button>
              )}
              <button 
                onClick={handleFullReset}
                disabled={isResetting}
                className={`px-4 py-2 rounded-xl ${
                  isConfirming ? 'bg-red-500 hover:bg-red-400 animate-pulse' : 'bg-red-600 hover:bg-red-500'
                } text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-red-600/20 transition-all active:scale-95 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isResetting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <RotateCcw className="w-4 h-4" />
                )}
                {isResetting ? 'Resetting...' : isConfirming ? 'Click to Confirm Reset' : 'Reset OS'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
