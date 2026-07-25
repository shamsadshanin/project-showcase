import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Minus,
  Square,
  Copy,
  X,
  Cpu,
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
  Smile
} from 'lucide-react';
import { OSWindow as OSWindowType } from '../../types/os';

interface OSWindowProps {
  window: OSWindowType;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  children: React.ReactNode;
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

export const OSWindow: React.FC<OSWindowProps> = ({
  window,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  children,
}) => {
  if (window.isMinimized) return null;

  const IconComp = ICON_MAP[window.icon] || Cpu;

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={onFocus}
      style={{
        zIndex: window.zIndex,
        left: window.isMaximized ? 0 : window.position.x,
        top: window.isMaximized ? 0 : window.position.y,
        width: window.isMaximized ? '100vw' : window.size.width,
        height: window.isMaximized ? 'calc(100vh - 48px)' : window.size.height,
      }}
      className={`fixed rounded-none md:rounded-2xl overflow-hidden flex flex-col border shadow-2xl transition-all inset-0 md:inset-auto ${
        window.isMaximized ? 'w-screen h-[calc(100vh-48px)]' : 'w-full md:w-auto h-[calc(100vh-52px)] md:h-auto max-h-[calc(100vh-52px)]'
      } ${
        isActive
          ? 'bg-slate-900/95 border-blue-500/40 shadow-blue-500/10'
          : 'bg-slate-900/85 border-slate-700/50 shadow-black/50'
      } backdrop-blur-3xl select-none`}
    >
      {/* Title Bar */}
      <div
        onDoubleClick={onMaximize}
        className={`h-12 md:h-11 px-4 flex items-center justify-between border-b cursor-move shrink-0 ${
          isActive
            ? 'bg-slate-800/90 border-slate-700/60 text-white'
            : 'bg-slate-800/40 border-slate-800 text-slate-300'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <IconComp className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="text-xs md:text-sm font-bold tracking-tight truncate">{window.title}</span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-2 md:gap-1.5 shrink-0">
          <button
            onClick={onMinimize}
            className="w-9 h-9 md:w-7 md:h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-300 transition-all active:scale-95"
            title="Minimize"
          >
            <Minus className="w-4 h-4 md:w-3.5 md:h-3.5" />
          </button>
          <button
            onClick={onMaximize}
            className="hidden md:flex w-7 h-7 rounded-lg hover:bg-white/10 items-center justify-center text-slate-300 transition-all active:scale-95"
            title={window.isMaximized ? 'Restore' : 'Maximize'}
          >
            {window.isMaximized ? <Copy className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onClose}
            className="w-9 h-9 md:w-7 md:h-7 rounded-lg hover:bg-red-500/20 hover:text-red-400 flex items-center justify-center text-slate-300 transition-all active:scale-95"
            title="Close"
          >
            <X className="w-4 h-4 md:w-3.5 md:h-3.5" />
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="flex-1 overflow-auto bg-slate-950/60 text-white relative">
        {children}
      </div>
    </motion.div>
  );
};
