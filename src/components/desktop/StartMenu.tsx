import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Power,
  RotateCcw,
  Moon,
  Lock,
  ShoppingBag,
  Sparkles,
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
  Smile,
  Cpu,
  Layers,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { AppDefinition, UserProfile, IndustryPack } from '../../types/os';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppDefinition[];
  packs: IndustryPack[];
  user: UserProfile;
  onOpenApp: (appId: string) => void;
  setBootState: (state: any) => void;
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

export const StartMenu: React.FC<StartMenuProps> = ({
  isOpen,
  onClose,
  apps,
  packs,
  user,
  onOpenApp,
  setBootState,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'industry' | 'core'>('all');

  if (!isOpen) return null;

  const filteredApps = apps.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === 'industry') return matchesSearch && app.category === 'Industry';
    if (activeTab === 'core') return matchesSearch && app.category !== 'Industry';
    return matchesSearch;
  });

  const installedPacks = packs.filter((p) => p.installed);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        className="fixed bottom-12 sm:bottom-14 left-0 sm:left-3 right-0 sm:right-auto w-full sm:w-[560px] max-w-full sm:max-w-[calc(100vw-24px)] h-[85vh] sm:h-[620px] bg-slate-900/95 sm:bg-slate-900/90 backdrop-blur-3xl border-t sm:border border-white/15 rounded-t-3xl sm:rounded-3xl shadow-2xl z-[8500] flex flex-col p-4 sm:p-6 text-white overflow-hidden select-none"
      >
        {/* Search Bar */}
        <div className="relative mb-5">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Type to search apps, installed packs, files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/80 transition-all"
            autoFocus
          />
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            All Apps ({apps.length})
          </button>
          <button
            onClick={() => setActiveTab('industry')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'industry'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Installed Packs ({installedPacks.length})
          </button>
          <button
            onClick={() => setActiveTab('core')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'core'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            OS Core Apps
          </button>
        </div>

        {/* App Grid List */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Available OS Applications
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {filteredApps.map((app) => {
                const IconComp = ICON_MAP[app.icon] || Cpu;
                return (
                  <button
                    key={app.id}
                    onClick={() => {
                      onOpenApp(app.id);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/40 hover:bg-slate-800/90 border border-slate-700/40 hover:border-blue-500/50 text-left transition-all group active:scale-95"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-xs font-semibold text-white truncate">{app.name}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{app.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Installed Packs Showcase */}
          {installedPacks.length > 0 && (
            <div className="pt-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Active Industry Modules ({installedPacks.length})
              </h3>
              <div className="space-y-1.5">
                {installedPacks.map((pack) => {
                  const PackIcon = ICON_MAP[pack.icon] || Layers;
                  return (
                    <div
                      key={pack.id}
                      onClick={() => {
                        const targetApp = apps.find((a) => a.packId === pack.id);
                        if (targetApp) {
                          onOpenApp(targetApp.id);
                          onClose();
                        }
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/30 hover:bg-slate-800/80 border border-slate-700/30 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                          <PackIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">{pack.name}</div>
                          <div className="text-[10px] text-slate-400">{pack.tagline}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Bottom User Profile & Power Controls */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-2">
          <div className="flex items-center gap-3">
            <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-blue-400/50" />
            <div>
              <div className="text-xs font-bold text-white">{user.name}</div>
              <div className="text-[10px] text-slate-400">{user.role} • {user.department}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/80">
            <button
              onClick={() => {
                setBootState('LOCKED');
                onClose();
              }}
              title="Lock OS"
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all"
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setBootState('SLEEP');
                onClose();
              }}
              title="Sleep"
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all"
            >
              <Moon className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setBootState('BOOTING');
                onClose();
              }}
              title="Restart"
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setBootState('SHUTDOWN');
                onClose();
              }}
              title="Shut Down"
              className="p-1.5 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
            >
              <Power className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
