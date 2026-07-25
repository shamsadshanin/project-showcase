import React from 'react';
import { motion } from 'motion/react';
import { 
  Monitor, 
  ChevronRight, 
  Plus, 
  Settings, 
  Activity, 
  GraduationCap, 
  Store, 
  Utensils, 
  Sparkles,
  Cpu
} from 'lucide-react';
import { OSInstance, OSBootState } from '../../types/os';

interface BootMenuProps {
  instances: OSInstance[];
  onSelect: (instance: OSInstance) => void;
  onNewInstall: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  'pack-healthcare': Activity,
  'pack-education': GraduationCap,
  'pack-retail': Store,
  'pack-restaurant': Utensils,
  'enterprise-ai': Sparkles
};

export const BootMenu: React.FC<BootMenuProps> = ({ instances, onSelect, onNewInstall }) => {
  return (
    <div className="fixed inset-0 z-[10000] bg-slate-950 flex flex-col items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl space-y-12"
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white shadow-2xl shadow-blue-500/20">
            <Cpu className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter">Synex<span className="text-blue-500">OS</span> Boot Manager</h1>
            <p className="text-slate-500 text-sm font-medium">Choose an operating system to start or manage installations.</p>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-2">Installed Environments</h2>
          <div className="grid grid-cols-1 gap-3">
            {instances.map((instance, idx) => {
              const Icon = ICON_MAP[instance.packId] || Monitor;
              return (
                <motion.button
                  key={instance.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => onSelect(instance)}
                  className="w-full p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-900 border border-white/5 hover:border-blue-500/40 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">{instance.name}</h3>
                      <p className="text-[10px] text-slate-500 font-mono">License: {instance.licenseKey.slice(0, 8)}... • Installed: {new Date(instance.installedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </motion.button>
              );
            })}

            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: instances.length * 0.1 }}
              onClick={onNewInstall}
              className="w-full p-5 rounded-2xl bg-slate-900/20 hover:bg-blue-600/10 border border-dashed border-white/10 hover:border-blue-500/50 flex items-center justify-center gap-3 group transition-all"
            >
              <Plus className="w-5 h-5 text-slate-500 group-hover:text-blue-400" />
              <span className="text-sm font-bold text-slate-400 group-hover:text-blue-400">Install New Industry Workspace</span>
            </motion.button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 text-slate-600">
          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider hover:text-white transition-colors">
            <Settings className="w-3 h-3" /> BIOS Settings
          </button>
          <div className="w-1 h-1 rounded-full bg-slate-800" />
          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider hover:text-white transition-colors">
            Advanced Startup
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-8 text-[10px] text-slate-700 font-mono">
        Synex UEFI Bootloader v2.4.0-release • x64 Architecture
      </div>
    </div>
  );
};
