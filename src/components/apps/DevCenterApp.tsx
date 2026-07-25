import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Book, 
  Code2, 
  Rocket, 
  Layers, 
  Database, 
  Terminal, 
  Cpu, 
  ChevronRight, 
  Copy, 
  Check,
  ExternalLink,
  Github,
  Zap,
  Globe,
  Lock
} from 'lucide-react';

interface DocSection {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

export const DevCenterApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('getting-started');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const sections: DocSection[] = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: Rocket,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Welcome to SynexOS SDK</h2>
            <p className="text-slate-400">SynexOS is built on a modular micro-kernel architecture designed for industry verticalization. Developers can build "Industry Packs" that completely transform the OS experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white">Industry Packs</h3>
              <p className="text-xs text-slate-400">Self-contained modules containing apps, database schemas, and workflows for specific verticals like Healthcare or Retail.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white">Micro-Kernel</h3>
              <p className="text-xs text-slate-400">The core OS provides shared services: Authentication, Global Search, AI Intelligence, and Window Management.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" /> Quick Start
            </h3>
            <div className="relative group">
              <pre className="p-5 rounded-2xl bg-slate-950 border border-white/10 font-mono text-sm text-blue-300 overflow-x-auto">
                <code>{`npx create-synex-pack my-healthcare-pack --template=erp`}</code>
              </pre>
              <button 
                onClick={() => copyToClipboard('npx create-synex-pack my-healthcare-pack --template=erp')}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 transition-all opacity-0 group-hover:opacity-100"
              >
                {copiedCode === 'npx create-synex-pack my-healthcare-pack --template=erp' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'marketplace-core',
      title: 'Marketplace Core',
      icon: Globe,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Marketplace Architecture</h2>
            <p className="text-slate-400">The Marketplace is the central distribution hub for Industry Packs. Every pack submitted undergoes automated security audits and API compatibility checks.</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5">
              <h3 className="font-bold text-white mb-2">The Pack Lifecycle</h3>
              <div className="flex flex-col gap-4">
                {[
                  { step: '1', title: 'Development', desc: 'Build using the Synex SDK and local emulator.' },
                  { step: '2', title: 'Manifest Signing', desc: 'Generate a unique RSA-signed manifest for your pack.' },
                  { step: '3', title: 'Submission', desc: 'Upload to Synex Central for peer and automated review.' },
                  { step: '4', title: 'Distribution', desc: 'Available for global installation via the OS Marketplace.' },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-blue-400 shrink-0 border border-blue-500/20">
                      {s.step}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{s.title}</h4>
                      <p className="text-xs text-slate-500">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-start gap-4">
              <Lock className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm">Enterprise Security</h4>
                <p className="text-xs text-slate-400">All marketplace apps run in a secure sandbox. Access to system APIs (FileSystem, Network, AI) must be explicitly declared in the manifest permissions.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'developing-packs',
      title: 'Developing Packs',
      icon: Code2,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Building Industry Packs</h2>
            <p className="text-slate-400">A pack is a JSON manifest file that defines the vertical environment.</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Example Manifest (pack.json)</h3>
            <div className="relative group">
              <pre className="p-5 rounded-2xl bg-slate-950 border border-white/10 font-mono text-xs text-blue-300 overflow-x-auto leading-relaxed">
                <code>{`{
  "id": "pack-healthcare-pro",
  "name": "Healthcare ERP",
  "icon": "Stethoscope",
  "version": "1.0.0",
  "apps": [
    {
      "id": "app-patient-records",
      "name": "Patient Records",
      "componentKey": "IndustryAppHost",
      "permissions": ["db_read", "db_write", "ai_copilot"]
    }
  ],
  "tables": [
    {
      "name": "patients",
      "columns": [
        { "name": "id", "type": "uuid", "primaryKey": true },
        { "name": "name", "type": "string" }
      ]
    }
  ]
}`}</code>
              </pre>
              <button 
                onClick={() => copyToClipboard('pack-json-example')}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 transition-all opacity-0 group-hover:opacity-100"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {['React Hooks', 'Industry UI Kit', 'AI SDK'].map((tech) => (
              <div key={tech} className="p-3 rounded-xl bg-slate-900 border border-white/5 text-center">
                <span className="text-[10px] font-bold text-blue-400">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'database-api',
      title: 'Database & API',
      icon: Database,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Unified Data Layer</h2>
            <p className="text-slate-400">Access the OS database through a high-level abstracted API that supports natural language queries and type-safe transactions.</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Querying Data</h3>
            <div className="relative group">
              <pre className="p-5 rounded-2xl bg-slate-950 border border-white/10 font-mono text-xs text-blue-300 overflow-x-auto">
                <code>{`const patients = await synex.db.query('healthcare_patients')
  .where('status', '==', 'Critical')
  .limit(10)
  .execute();`}</code>
              </pre>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-400" /> AI Grounding
              </h3>
              <p className="text-xs text-slate-400">You can ground the Gemini Intelligence engine directly in your pack's tables for specialized domain knowledge.</p>
              <pre className="p-3 rounded-xl bg-slate-950 border border-white/5 font-mono text-[10px] text-purple-300">
                <code>{`const insight = await synex.ai.ask('Summarize today admissions', {
  grounding: ['healthcare_patients', 'healthcare_triage']
});`}</code>
              </pre>
            </div>
          </div>
        </div>
      )
    }
  ];

  const activeSection = sections.find(s => s.id === activeTab) || sections[0];

  return (
    <div className="h-full bg-slate-950 flex flex-col overflow-hidden text-slate-300">
      {/* Header */}
      <div className="px-8 py-10 border-b border-white/5 bg-gradient-to-r from-slate-950 to-slate-900 relative">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
            <Terminal className="w-3 h-3" /> Developer Documentation
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter">Synex<span className="text-blue-500">OS</span> SDK Guide</h1>
          <p className="text-slate-400 text-sm max-w-2xl">The official guide for engineering vertical-specific enterprise operating systems, packs, and marketplace extensions.</p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-20 hidden lg:block">
          <Code2 className="w-48 h-48 text-blue-500" />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-64 border-r border-white/5 bg-slate-950/50 flex flex-col p-4 overflow-y-auto">
          <div className="space-y-1">
            <h3 className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Core Docs</h3>
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeTab === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                      : 'text-slate-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  {section.title}
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-4 border-t border-white/5 space-y-4">
            <div className="px-4 py-3 rounded-xl bg-slate-900/50 border border-white/5">
              <p className="text-[10px] text-slate-500 mb-2">SDK Version</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">v4.2.0-lts</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
              </div>
            </div>
            
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/5 text-xs font-bold text-slate-400 hover:text-white hover:bg-white/5 transition-all">
              <Github className="w-4 h-4" /> View on GitHub
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-slate-950/30">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 max-w-4xl mx-auto"
          >
            {activeSection.content}

            {/* Footer Navigation */}
            <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between text-slate-500">
              <div className="text-xs flex items-center gap-2">
                <Book className="w-4 h-4" /> Updated July 2026
              </div>
              <div className="flex gap-4">
                <button className="text-xs hover:text-blue-400 transition-colors">API Reference</button>
                <button className="text-xs hover:text-blue-400 transition-colors">CLI Tools</button>
                <button className="text-xs hover:text-blue-400 transition-colors">Submit Pack</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
