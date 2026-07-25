import React, { useState } from 'react';
import {
  ShoppingBag,
  Check,
  Plus,
  Trash2,
  Database,
  Layers,
  Sparkles,
  GitFork,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  ArrowUpRight,
  ShieldAlert,
  Upload
} from 'lucide-react';
import { IndustryPack, OSInstance } from '../../types/os';
import { PackSetupWizard } from '../desktop/PackSetupWizard';
import { db, doc, setDoc } from '../../lib/firebase';

interface MarketplaceAppProps {
  packs: IndustryPack[];
  onTogglePack: (packId: string, action: 'install' | 'uninstall') => void;
  onOpenApp: (appId: string) => void;
  onInstallInstance?: (instance: OSInstance) => void;
}

export const MarketplaceApp: React.FC<MarketplaceAppProps> = ({ packs, onTogglePack, onOpenApp, onInstallInstance }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPack, setSelectedPack] = useState<IndustryPack | null>(packs[0] || null);
  const [showWizard, setShowWizard] = useState(false);

  const categories = ['All', 'Healthcare', 'Education', 'Commerce', 'Operations', 'Services', 'Public Sector'];

  const handleCreateInstance = async (pack: IndustryPack) => {
    const newInstance: OSInstance = {
      id: `os-${Date.now()}`,
      packId: pack.id,
      name: pack.name,
      licenseKey: `MKTP-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      installedAt: Date.now()
    };

    try {
      // Save to Firestore
      await setDoc(doc(db, 'instances', newInstance.id), newInstance);
      
      if (onInstallInstance) {
        onInstallInstance(newInstance);
      }
      
      alert(`${pack.name} has been added to your Boot Menu. It will be available on the next system restart.`);
      onTogglePack(pack.id, 'install');
    } catch (error) {
      console.error("Error adding instance:", error);
      alert("Failed to add system instance.");
    }
  };

  const filteredPacks = packs.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      {/* Top Banner */}
      <div className="p-6 bg-gradient-to-r from-blue-900/60 via-slate-900 to-purple-900/40 border-b border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-extrabold tracking-tight">SynexOS Industry Marketplace</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Install modular Industry Packs to immediately generate database schemas, custom UI dashboards, RBAC permissions, and automated workflows.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowWizard(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
          >
            <Upload className="w-4 h-4" />
            Upload Pack
          </button>
          <div className="bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-700 text-xs font-medium">
            Installed: <span className="text-emerald-400 font-bold">{packs.filter((p) => p.installed).length}</span> / {packs.length} Packs
          </div>
        </div>
      </div>

      {/* Wizards */}
      {showWizard && (
        <PackSetupWizard 
          onClose={() => setShowWizard(false)}
          onInstallComplete={(name) => {
            const mockPack: any = { id: `custom-${Date.now()}`, name };
            handleCreateInstance(mockPack);
            setShowWizard(false);
          }}
        />
      )}

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left List Pane */}
        <div className="w-full md:w-1/2 lg:w-5/12 border-r border-slate-800 flex flex-col overflow-hidden bg-slate-900/40">
          {/* Filter Bar */}
          <div className="p-4 border-b border-slate-800 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search Industry Packs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Pack Cards */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {filteredPacks.map((pack) => {
              const isSelected = selectedPack?.id === pack.id;
              return (
                <div
                  key={pack.id}
                  onClick={() => setSelectedPack(pack)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-slate-800/90 border-blue-500 shadow-lg shadow-blue-500/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
                        {pack.name[0]}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white leading-tight">{pack.name}</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">{pack.tagline}</p>
                      </div>
                    </div>

                    {pack.installed ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1 shrink-0">
                        <Check className="w-3 h-3" /> Installed
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-bold shrink-0">
                        Available
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 line-clamp-2 leading-relaxed">
                    {pack.description}
                  </p>

                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400">
                    <span className="bg-slate-800 px-2 py-0.5 rounded-md">{pack.category}</span>
                    <span>v{pack.version}</span>
                    <span>• {pack.author}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Detail Pane */}
        <div className="hidden md:flex flex-1 flex-col overflow-y-auto p-6 bg-slate-950 custom-scrollbar">
          {selectedPack ? (
            <div className="space-y-6 max-w-2xl mx-auto w-full">
              {/* Header Details */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/20">
                      {selectedPack.name[0]}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">{selectedPack.name}</h2>
                      <p className="text-xs text-slate-400">{selectedPack.tagline}</p>
                    </div>
                  </div>
                </div>

                <div>
                  {selectedPack.installed ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const targetApp = selectedPack.apps[0];
                          if (targetApp) onOpenApp(targetApp.id);
                        }}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-500/25 flex items-center gap-1.5 transition-all"
                      >
                        Launch App <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onTogglePack(selectedPack.id, 'uninstall')}
                        className="px-3 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-xs font-bold transition-all"
                      >
                        Uninstall
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleCreateInstance(selectedPack)}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" /> Add to Boot Menu
                    </button>
                  )}
                </div>
              </div>

              {/* Sample Metrics Cards */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Live Industry Metrics</h4>
                <div className="grid grid-cols-3 gap-3">
                  {selectedPack.metrics.map((m, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                      <div className="text-lg font-bold text-white">{m.value}</div>
                      <div className="text-[10px] text-emerald-400 font-medium">{m.change}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Modular Capabilities Installed</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedPack.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mounted Schema Tables */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Dynamic Database Schema</h4>
                {selectedPack.tables.length > 0 ? (
                  <div className="space-y-2">
                    {selectedPack.tables.map((t) => (
                      <div key={t.tableName} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-blue-400 flex items-center gap-2">
                            <Database className="w-3.5 h-3.5 text-slate-400" />
                            {t.tableName}
                          </span>
                          <span className="text-[10px] text-slate-500">{t.rows.length} rows preloaded</span>
                        </div>
                        <p className="text-xs text-slate-400">{t.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">This pack generates dynamic schema on first workspace sync.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-24 text-slate-500 text-xs">
              Select an Industry Pack to view details.
            </div>
          )}
        </div>
      </div>
      {/* Mobile Detail Modal */}
      {selectedPack && (
        <div className="md:hidden fixed inset-x-0 bottom-0 top-16 bg-slate-950/95 backdrop-blur-2xl border-t border-slate-800 z-[9000] p-5 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center">
                {selectedPack.name[0]}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{selectedPack.name}</h3>
                <p className="text-[11px] text-slate-400">{selectedPack.tagline}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedPack(null)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-slate-300"
            >
              Close
            </button>
          </div>

          <p className="text-xs text-slate-300 mb-4 leading-relaxed">{selectedPack.description}</p>

          <div className="space-y-4 flex-1">
            <div>
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Metrics</h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedPack.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <div className="text-[10px] text-slate-400">{m.label}</div>
                    <div className="text-base font-bold text-white">{m.value}</div>
                    <div className="text-[10px] text-emerald-400 font-medium">{m.change}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex gap-2">
              {selectedPack.installed ? (
                <>
                  <button
                    onClick={() => {
                      const targetApp = selectedPack.apps[0];
                      if (targetApp) onOpenApp(targetApp.id);
                      setSelectedPack(null);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
                  >
                    Launch App
                  </button>
                  <button
                    onClick={() => onTogglePack(selectedPack.id, 'uninstall')}
                    className="px-4 py-2.5 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold"
                  >
                    Uninstall
                  </button>
                </>
              ) : (
                <button
                  onClick={() => onTogglePack(selectedPack.id, 'install')}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  Install Industry Pack
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
