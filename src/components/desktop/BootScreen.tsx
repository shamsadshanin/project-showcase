import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Power, RotateCcw, ShieldCheck, Cpu, Database, HardDrive, Sparkles } from 'lucide-react';
import { OSBootState, OSInstance } from '../../types/os';

interface BootScreenProps {
  bootState: OSBootState;
  setBootState: (state: OSBootState) => void;
  instances?: OSInstance[];
  isLoadingInstances?: boolean;
  firestoreError?: string | null;
}

export const BootScreen: React.FC<BootScreenProps> = ({ 
  bootState, 
  setBootState, 
  instances = [],
  isLoadingInstances = false,
  firestoreError = null
}) => {
  const [progress, setProgress] = useState(0);
  const [biosText, setBiosText] = useState<string[]>([]);

  useEffect(() => {
    if (bootState === 'BOOTING') {
      setProgress(0);
      setBiosText(['[BIOS] SynexOS Enterprise Architecture v10.4', '[MEM] 16384 MB DDR5 OK', '[DISK] NVMe SSD SynexOS-Root Mounted']);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 100;
          const next = prev + Math.floor(Math.random() * 18 + 10);
          if (next > 40 && !biosText.includes('[KERN] Microkernel initializing...')) {
            setBiosText((t) => [...t, '[KERN] Microkernel initializing...', '[PACK] Mounting active Industry Packs...']);
          }
          if (next > 75 && !biosText.includes('[AI] Gemini Synex Intelligence online.')) {
            setBiosText((t) => [...t, '[AI] Gemini Synex Intelligence online.', '[SEC] Enterprise RBAC Security active.']);
          }
          return next > 100 ? 100 : next;
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [bootState]);

  useEffect(() => {
    if (bootState === 'BOOTING' && progress >= 100 && !isLoadingInstances) {
      const timer = setTimeout(() => {
        if (instances.length >= 1) {
          setBootState('BOOT_MENU');
        } else if (firestoreError) {
          // If we have an error, we might stay here or go to setup as fallback
          // but at least we can see the error in logs and handle it.
          // For now, let's still go to SETUP but we've logged it.
          setBootState('SETUP');
        } else {
          setBootState('SETUP');
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [bootState, progress, isLoadingInstances, instances.length, setBootState, firestoreError]);

  if (bootState === 'DESKTOP') return null;

  if (bootState === 'SHUTDOWN') {
    return (
      <div className="fixed inset-0 z-[9999] bg-black text-white flex flex-col items-center justify-center p-6 select-none">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-red-950/60 border border-red-500/30 flex items-center justify-center text-red-400">
            <Power className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-200">SynexOS is powered off</h1>
          <p className="text-sm text-neutral-400">Press the power button to start the Business OS.</p>
          <button
            onClick={() => setBootState('BOOTING')}
            className="mt-6 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-500/25 flex items-center gap-2 mx-auto transition-all active:scale-95"
          >
            <Power className="w-4 h-4" />
            Power On SynexOS
          </button>
        </motion.div>
      </div>
    );
  }

  if (bootState === 'SLEEP') {
    return (
      <div
        onClick={() => setBootState('LOGIN')}
        className="fixed inset-0 z-[9999] bg-neutral-950/95 backdrop-blur-3xl text-neutral-300 flex flex-col items-center justify-center cursor-pointer select-none"
      >
        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 3 }} className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto text-blue-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <p className="text-lg font-medium text-neutral-200">SynexOS is in Sleep Mode</p>
          <p className="text-xs text-neutral-400">Click anywhere or press any key to wake up</p>
        </motion.div>
      </div>
    );
  }

  if (bootState === 'BOOTING') {
    return (
      <div className="fixed inset-0 z-[9999] bg-slate-950 text-white flex flex-col items-center justify-between p-8 select-none font-sans overflow-hidden">
        <div className="w-full max-w-xl text-xs font-mono text-slate-400 space-y-1 opacity-75">
          {biosText.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        <div className="text-center space-y-6 max-w-sm w-full">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-500 blur-xl opacity-50 animate-pulse" />
            <div className="relative w-24 h-24 rounded-3xl bg-slate-900 border border-slate-700/60 shadow-2xl flex items-center justify-center text-blue-400">
              <Cpu className="w-12 h-12" />
            </div>
          </motion.div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">Synex<span className="text-blue-500">OS</span></h1>
            <p className="text-xs font-medium text-slate-400 mt-1">One Core. Infinite Industries.</p>
          </div>

          <div className="space-y-2">
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden border border-slate-700/50">
              <motion.div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Loading Business Kernel...</span>
              <span className="font-mono">{progress}%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Enterprise RBAC</span>
          <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-blue-400" /> Dynamic Schema</span>
          <span className="flex items-center gap-1.5"><HardDrive className="w-3.5 h-3.5 text-purple-400" /> Microkernel Core</span>
        </div>
      </div>
    );
  }

  return null;
};
