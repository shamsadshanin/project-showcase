import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Search,
  Bell,
  Wifi,
  Volume2,
  SlidersHorizontal,
  ChevronUp,
  Cpu,
  ShoppingBag,
  FolderKanban,
  Database,
  Terminal,
  Settings,
  Activity,
  BarChart3,
  GitFork,
  Stethoscope,
  School,
  ChefHat,
  ShoppingCart,
  TrendingUp,
  Briefcase,
  Receipt,
  PackageCheck,
  BookOpen,
  FlaskConical,
  KeyRound,
  Hammer,
  Cog,
  Package,
  TestTube,
  Trophy,
  Globe,
  Shield,
  Smile
} from 'lucide-react';
import { OSWindow, OSInstance, OSTheme } from '../../types/os';

interface TaskbarProps {
  windows: OSWindow[];
  activeWindowId: string | null;
  onSelectWindow: (id: string) => void;
  onToggleStartMenu: () => void;
  isStartMenuOpen: boolean;
  onToggleQuickSettings: () => void;
  onToggleNotifications: () => void;
  onOpenApp: (appId: string) => void;
  onToggleCopilot: () => void;
  onOpenGlobalSearch: () => void;
  unreadNotificationsCount: number;
  activeInstance?: OSInstance | null;
  theme: OSTheme;
}

const ICON_MAP: Record<string, React.ElementType> = {
  ShoppingBag,
  Sparkles,
  GitFork,
  FolderKanban,
  Database,
  Terminal,
  Settings,
  Activity,
  BarChart3,
  Stethoscope,
  School,
  ChefHat,
  ShoppingCart,
  TrendingUp,
  Briefcase,
  Receipt,
  PackageCheck,
  BookOpen,
  FlaskConical,
  KeyRound,
  Hammer,
  Cog,
  Package,
  TestTube,
  Trophy,
  Globe,
  Shield,
  Smile,
  Cpu,
};

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  onSelectWindow,
  onToggleStartMenu,
  isStartMenuOpen,
  onToggleQuickSettings,
  onToggleNotifications,
  onOpenApp,
  onToggleCopilot,
  onOpenGlobalSearch,
  unreadNotificationsCount,
  activeInstance,
  theme
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setDateStr(now.toLocaleDateString([], { month: 'short', day: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const isLight = theme === 'light';

  return (
    <div className={`fixed bottom-0 left-0 right-0 h-12 backdrop-blur-2xl border-t z-[8000] flex items-center justify-between px-3 select-none shadow-2xl transition-all ${
      isLight ? 'bg-white/80 border-black/10 text-slate-900' : 'bg-slate-900/80 border-white/10 text-white'
    }`}>
      {/* Left: Start Menu & Search */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleStartMenu}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all ${
            isStartMenuOpen
              ? 'bg-blue-600/90 text-white shadow-lg shadow-blue-500/30'
              : `hover:bg-black/5 ${isLight ? 'text-slate-800' : 'text-slate-200'} active:scale-95`
          }`}
        >
          <div className="w-5 h-5 rounded-lg bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center font-bold text-[10px] text-white">
            S
          </div>
          <span className="text-xs font-semibold tracking-wide hidden sm:inline">
            {activeInstance?.name || 'SynexOS'}
          </span>
        </button>

        <button
          onClick={onOpenGlobalSearch}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-all active:scale-95 ${
            isLight ? 'bg-slate-100/60 hover:bg-slate-100/90 border-black/5 text-slate-600' : 'bg-slate-800/60 hover:bg-slate-800/90 border-white/10 text-slate-300'
          }`}
        >
          <Search className="w-3.5 h-3.5 text-blue-400" />
          <span className="hidden md:inline">Search OS (Cmd+K)...</span>
        </button>

        {/* Quick Launcher Icons */}
        <div className={`h-5 w-px mx-1 hidden sm:block ${isLight ? 'bg-black/10' : 'bg-white/10'}`} />

        <button
          onClick={() => onOpenApp('app-marketplace')}
          title="Marketplace"
          className={`p-1.5 rounded-xl transition-all active:scale-95 hidden sm:flex ${isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
        >
          <ShoppingBag className="w-4 h-4 text-emerald-400" />
        </button>

        <button
          onClick={() => onOpenApp('app-file-explorer')}
          title="File Explorer"
          className={`p-1.5 rounded-xl transition-all active:scale-95 hidden sm:flex ${isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
        >
          <FolderKanban className="w-4 h-4 text-amber-400" />
        </button>

        <button
          onClick={() => onOpenApp('app-automation')}
          title="Automation Engine"
          className={`p-1.5 rounded-xl transition-all active:scale-95 hidden sm:flex ${isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
        >
          <GitFork className="w-4 h-4 text-purple-400" />
        </button>
      </div>

      {/* Middle: Open App Windows */}
      <div className="flex-1 max-w-2xl px-4 flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar">
        {windows.map((win) => {
          const IconComp = ICON_MAP[win.icon] || Cpu;
          const isActive = win.id === activeWindowId && !win.isMinimized;

          return (
            <button
              key={win.id}
              onClick={() => onSelectWindow(win.id)}
              className={`flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-medium transition-all max-w-[160px] truncate ${
                isActive
                  ? 'bg-blue-600/30 border border-blue-400/50 text-blue-500 shadow-md shadow-blue-500/10'
                  : win.isMinimized
                  ? `${isLight ? 'bg-slate-200/40 text-slate-400' : 'bg-slate-800/40 text-slate-400'} hover:bg-slate-300/80`
                  : `${isLight ? 'bg-slate-100/60 text-slate-600' : 'bg-slate-800/60 text-slate-200'} hover:bg-slate-200/90`
              }`}
            >
              <IconComp className="w-3.5 h-3.5 shrink-0 text-blue-400" />
              <span className="truncate">{win.title}</span>
              {isActive && <div className="w-1 h-1 rounded-full bg-blue-400" />}
            </button>
          );
        })}
      </div>

      {/* Right: AI Copilot & System Tray */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleCopilot}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-medium shadow-md shadow-blue-500/20 transition-all active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Synex AI</span>
        </button>

        <div className={`h-5 w-px mx-1 ${isLight ? 'bg-black/10' : 'bg-white/10'}`} />

        <button
          onClick={onToggleQuickSettings}
          className={`flex items-center gap-2 px-2.5 py-1 rounded-xl transition-all text-xs ${isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
        >
          <Wifi className={`w-3.5 h-3.5 ${isLight ? 'text-slate-600' : 'text-slate-300'}`} />
          <Volume2 className={`w-3.5 h-3.5 ${isLight ? 'text-slate-600' : 'text-slate-300'}`} />
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
        </button>

        <button
          onClick={onToggleNotifications}
          className={`relative p-1.5 rounded-xl transition-all ${isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'}`}
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          )}
        </button>

        {/* Clock & Date */}
        <div
          onClick={onToggleNotifications}
          className={`px-2 py-0.5 text-right cursor-pointer rounded-lg transition-all ${isLight ? 'hover:bg-black/5' : 'hover:bg-white/5'}`}
        >
          <div className={`text-xs font-semibold leading-none ${isLight ? 'text-slate-800' : 'text-white'}`}>{timeStr}</div>
          <div className="text-[10px] text-slate-500 leading-none mt-0.5">{dateStr}</div>
        </div>
      </div>
    </div>
  );
};
