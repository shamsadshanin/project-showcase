import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, FolderKanban, ShoppingBag, Database, ArrowRight, CornerDownLeft, Terminal } from 'lucide-react';
import { AppDefinition, IndustryPack, FileItem } from '../../types/os';

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppDefinition[];
  packs: IndustryPack[];
  files: FileItem[];
  onOpenApp: (appId: string) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  isOpen,
  onClose,
  apps,
  packs,
  files,
  onOpenApp,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedApps = apps.filter((a) =>
    a.name.toLowerCase().includes(query.toLowerCase()) ||
    a.description.toLowerCase().includes(query.toLowerCase())
  );

  const matchedPacks = packs.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  const matchedFiles = files.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[9500] bg-black/60 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: -20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: -20 }}
        className="w-full max-w-2xl bg-slate-900/95 border border-white/20 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col"
      >
        {/* Search Input Bar */}
        <div className="relative p-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-400 shrink-0" />
          <input
            type="text"
            placeholder="Search anything in SynexOS (apps, patients, invoices, files, SQL)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-white placeholder-slate-400 text-base focus:outline-none font-sans"
            autoFocus
          />
          <kbd className="hidden sm:inline-block px-2 py-1 bg-slate-800 border border-slate-700 rounded-md text-[10px] text-slate-400 font-mono">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="p-4 max-h-[420px] overflow-y-auto space-y-4 custom-scrollbar">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-slate-400 text-xs space-y-2">
              <Sparkles className="w-8 h-8 text-blue-400 mx-auto opacity-50 animate-pulse" />
              <p className="font-medium text-slate-300">SynexOS Global Command Palette</p>
              <p className="text-[11px] text-slate-500">Type "Hospital", "Invoices", "Payroll", "SQL", or file names to jump instantly.</p>
            </div>
          ) : (
            <>
              {/* App Results */}
              {matchedApps.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Applications</h4>
                  <div className="space-y-1">
                    {matchedApps.slice(0, 4).map((app) => (
                      <button
                        key={app.id}
                        onClick={() => {
                          onOpenApp(app.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/30 border border-transparent text-left transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                            {app.name[0]}
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-white">{app.name}</div>
                            <div className="text-[10px] text-slate-400">{app.description}</div>
                          </div>
                        </div>
                        <CornerDownLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Industry Pack Results */}
              {matchedPacks.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Industry Packs</h4>
                  <div className="space-y-1">
                    {matchedPacks.slice(0, 3).map((pack) => (
                      <div
                        key={pack.id}
                        onClick={() => {
                          onOpenApp('app-marketplace');
                          onClose();
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-emerald-600/20 hover:border-emerald-500/30 border border-transparent cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                            <ShoppingBag className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-white">{pack.name}</div>
                            <div className="text-[10px] text-slate-400">{pack.tagline} • {pack.installed ? 'Installed' : 'Available in Marketplace'}</div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* File Results */}
              {matchedFiles.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Workspace Files</h4>
                  <div className="space-y-1">
                    {matchedFiles.slice(0, 3).map((file) => (
                      <div
                        key={file.id}
                        onClick={() => {
                          onOpenApp('app-file-explorer');
                          onClose();
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-amber-600/20 hover:border-amber-500/30 border border-transparent cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <FolderKanban className="w-4 h-4 text-amber-400" />
                          <div>
                            <div className="text-xs font-semibold text-white">{file.name}</div>
                            <div className="text-[10px] text-slate-400">{file.size || 'Folder'} • Updated {file.updatedAt}</div>
                          </div>
                        </div>
                        <CornerDownLeft className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-white/10 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-slate-800 rounded">ESC</kbd> to close</span>
          <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-blue-400" /> Powered by SynexOS Microkernel</span>
        </div>
      </motion.div>
    </div>
  );
};
