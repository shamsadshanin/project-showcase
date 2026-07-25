import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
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
  Plus,
  RefreshCcw,
  FileCode
} from 'lucide-react';
import { OSWindow, AppDefinition, IndustryPack, UserProfile, OSNotification, OSTheme, OSInstance } from '../../types/os';
import { OSWindow as OSWindowComp } from './OSWindow';
import { Taskbar } from './Taskbar';
import { StartMenu } from './StartMenu';
import { QuickSettings } from './QuickSettings';
import { NotificationCenter } from './NotificationCenter';
import { GlobalSearch } from './GlobalSearch';

// App Components Import
import { MarketplaceApp } from '../apps/MarketplaceApp';
import { IndustryAppHost } from '../apps/IndustryAppHost';
import { AutomationBuilderApp } from '../apps/AutomationBuilderApp';
import { AICopilotApp } from '../apps/AICopilotApp';
import { FileExplorerApp } from '../apps/FileExplorerApp';
import { DatabaseManagerApp } from '../apps/DatabaseManagerApp';
import { TerminalApp } from '../apps/TerminalApp';
import { SystemSettingsApp } from '../apps/SystemSettingsApp';
import { ActivityMonitorApp } from '../apps/ActivityMonitorApp';
import { ReportCenterApp } from '../apps/ReportCenterApp';
import { DevCenterApp } from '../apps/DevCenterApp';

interface DesktopProps {
  user: UserProfile;
  apps: AppDefinition[];
  packs: IndustryPack[];
  wallpaper: string;
  setWallpaper: (w: string) => void;
  theme: OSTheme;
  setTheme: (t: OSTheme) => void;
  setBootState: (s: any) => void;
  onTogglePack: (packId: string, action: 'install' | 'uninstall') => void;
  activeInstance?: OSInstance | null;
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
  FileCode,
};

export const Desktop: React.FC<DesktopProps> = ({
  user,
  apps,
  packs,
  wallpaper,
  setWallpaper,
  theme,
  setTheme,
  setBootState,
  onTogglePack,
  activeInstance
}) => {
  const [windows, setWindows] = useState<OSWindow[]>([
    {
      id: 'win-marketplace',
      appId: 'app-marketplace',
      title: 'Marketplace',
      icon: 'ShoppingBag',
      componentKey: 'MarketplaceApp',
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      position: { x: 80, y: 40 },
      size: { width: 1020, height: 680 },
    },
  ]);

  const [activeWindowId, setActiveWindowId] = useState<string | null>('win-marketplace');
  const [maxZIndex, setMaxZIndex] = useState(10);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);
  const [isGlassmorphism, setIsGlassmorphism] = useState(true);
  const [brightness, setBrightness] = useState(100);
  const [volume, setVolume] = useState(80);

  const [notifications, setNotifications] = useState<OSNotification[]>([
    { id: 'n-1', title: 'SynexOS Kernel Ready', message: 'Microkernel running in full-stack Express mode.', timestamp: 'Just now', type: 'success', read: false },
    { id: 'n-2', title: 'Industry Packs Mounted', message: 'Healthcare, Education, CRM, Finance, HR modules active.', timestamp: '1m ago', type: 'info', read: false },
  ]);

  const addNotification = (notif: Omit<OSNotification, 'id' | 'read' | 'timestamp'>) => {
    const newNotif: OSNotification = {
      ...notif,
      id: `n-${Date.now()}`,
      read: false,
      timestamp: 'Just now'
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleOpenApp = (appId: string) => {
    const appDef = apps.find((a) => a.id === appId);
    if (!appDef) return;

    const existingWin = windows.find((w) => w.appId === appId);
    if (existingWin) {
      const nextZ = maxZIndex + 1;
      setMaxZIndex(nextZ);
      setWindows(
        windows.map((w) =>
          w.id === existingWin.id ? { ...w, isMinimized: false, zIndex: nextZ } : w
        )
      );
      setActiveWindowId(existingWin.id);
      return;
    }

    const nextZ = maxZIndex + 1;
    setMaxZIndex(nextZ);
    const newWin: OSWindow = {
      id: `win-${Date.now()}`,
      appId,
      title: appDef.name,
      icon: appDef.icon,
      componentKey: appDef.componentKey,
      isMinimized: false,
      isMaximized: false,
      zIndex: nextZ,
      position: { x: 60 + (windows.length % 5) * 30, y: 30 + (windows.length % 5) * 30 },
      size: { width: appDef.defaultWidth || 960, height: appDef.defaultHeight || 640 },
    };

    setWindows([...windows, newWin]);
    setActiveWindowId(newWin.id);
  };

  const handleFocusWindow = (id: string) => {
    const nextZ = maxZIndex + 1;
    setMaxZIndex(nextZ);
    setWindows(windows.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
    setActiveWindowId(id);
  };

  const handleCloseWindow = (id: string) => {
    setWindows(windows.filter((w) => w.id !== id));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const handleMinimizeWindow = (id: string) => {
    setWindows(windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const handleMaximizeWindow = (id: string) => {
    setWindows(
      windows.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  };

  const renderAppComponent = (win: OSWindow) => {
    const appDef = apps.find((a) => a.id === win.appId);

    if (win.componentKey === 'MarketplaceApp') {
      return (
        <MarketplaceApp 
          packs={packs} 
          onTogglePack={onTogglePack} 
          onOpenApp={handleOpenApp} 
          onInstallInstance={(instance) => {
            addNotification({
              title: 'System Installation',
              message: `${instance.name} added to Boot Manager. Restart system to switch environment.`,
              type: 'info'
            });
          }}
        />
      );
    }
    if (win.componentKey === 'IndustryAppHost') {
      const pack = packs.find((p) => p.id === appDef?.packId) || packs[0];
      return <IndustryAppHost pack={pack} />;
    }
    if (win.componentKey === 'AutomationBuilderApp') {
      return <AutomationBuilderApp workflows={packs.flatMap((p) => p.workflows)} />;
    }
    if (win.componentKey === 'AICopilotApp') {
      return <AICopilotApp />;
    }
    if (win.componentKey === 'FileExplorerApp') {
      return <FileExplorerApp activeInstance={activeInstance} />;
    }
    if (win.componentKey === 'DatabaseManagerApp') {
      return <DatabaseManagerApp packs={packs} activeInstance={activeInstance} />;
    }
    if (win.componentKey === 'TerminalApp') {
      return <TerminalApp packs={packs} activeInstance={activeInstance} />;
    }
    if (win.componentKey === 'SystemSettingsApp') {
      return (
        <SystemSettingsApp
          theme={theme}
          setTheme={setTheme}
          wallpaper={wallpaper}
          setWallpaper={setWallpaper}
          user={user}
          setBootState={setBootState}
        />
      );
    }
    if (win.componentKey === 'ActivityMonitorApp') {
      return <ActivityMonitorApp />;
    }
    if (win.componentKey === 'ReportCenterApp') {
      return <ReportCenterApp />;
    }
    if (win.componentKey === 'DevCenterApp') {
      return <DevCenterApp />;
    }

    return <div className="p-8 text-center text-slate-400">Application module loaded.</div>;
  };

  return (
    <div
      className={`fixed inset-0 select-none overflow-hidden bg-cover bg-center font-sans transition-all duration-300 ${
        theme === 'light' ? 'text-slate-900' : 'text-white'
      } theme-${theme}`}
      style={{ 
        backgroundImage: `url("${wallpaper}")`,
        filter: `brightness(${brightness}%)`
      }}
      onClick={() => {
        if (isStartMenuOpen) setIsStartMenuOpen(false);
        if (isQuickSettingsOpen) setIsQuickSettingsOpen(false);
      }}
    >
      {/* Desktop Grid Icons */}
      <div className="p-4 sm:p-6 grid grid-cols-3 sm:grid-cols-4 md:grid-flow-col md:grid-rows-6 gap-3 sm:gap-4 w-full md:w-max h-[calc(100vh-60px)] overflow-y-auto md:overflow-hidden">
        {apps.slice(0, 12).map((app) => {
          const IconComp = ICON_MAP[app.icon] || Cpu;
          return (
            <button
              key={app.id}
              onClick={(e) => {
                // On mobile / touch screens, single click opens app
                if (window.innerWidth < 768) {
                  e.stopPropagation();
                  handleOpenApp(app.id);
                }
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                handleOpenApp(app.id);
              }}
              className="w-full sm:w-24 h-22 sm:h-24 p-2 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-blue-400/50 backdrop-blur-md flex flex-col items-center justify-center text-center gap-1.5 transition-all group active:scale-95 shadow-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/40 text-blue-300 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                <IconComp className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-semibold text-white drop-shadow-md truncate w-full px-1">
                {app.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* OS Windows Container */}
      {windows.map((win) => (
        <OSWindowComp
          key={win.id}
          window={win}
          isActive={win.id === activeWindowId}
          onFocus={() => handleFocusWindow(win.id)}
          onClose={() => handleCloseWindow(win.id)}
          onMinimize={() => handleMinimizeWindow(win.id)}
          onMaximize={() => handleMaximizeWindow(win.id)}
        >
          {renderAppComponent(win)}
        </OSWindowComp>
      ))}

      {/* Start Menu Overlay */}
      <StartMenu
        isOpen={isStartMenuOpen}
        onClose={() => setIsStartMenuOpen(false)}
        apps={apps}
        packs={packs}
        user={user}
        onOpenApp={handleOpenApp}
        setBootState={setBootState}
      />

      {/* Quick Settings Drawer */}
      <QuickSettings
        isOpen={isQuickSettingsOpen}
        onClose={() => setIsQuickSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        isGlassmorphism={isGlassmorphism}
        setIsGlassmorphism={setIsGlassmorphism}
        brightness={brightness}
        setBrightness={setBrightness}
        volume={volume}
        setVolume={setVolume}
      />

      {/* Notification Center */}
      <NotificationCenter
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onClearAll={() => setNotifications([])}
      />

      {/* Command Palette Global Search */}
      <GlobalSearch
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
        apps={apps}
        packs={packs}
        files={[]}
        onOpenApp={handleOpenApp}
      />

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        onSelectWindow={handleFocusWindow}
        onToggleStartMenu={() => setIsStartMenuOpen(!isStartMenuOpen)}
        isStartMenuOpen={isStartMenuOpen}
        onToggleQuickSettings={() => setIsQuickSettingsOpen(!isQuickSettingsOpen)}
        onToggleNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
        onOpenApp={handleOpenApp}
        onToggleCopilot={() => handleOpenApp('app-copilot')}
        onOpenGlobalSearch={() => setIsGlobalSearchOpen(true)}
        unreadNotificationsCount={notifications.filter((n) => !n.read).length}
        activeInstance={activeInstance}
        theme={theme}
      />
    </div>
  );
};
