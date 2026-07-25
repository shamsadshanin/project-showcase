import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Code, FileText, Zap, BarChart3, Database } from 'lucide-react';
import { apiService } from '../../services/api';

export const AICopilotApp: React.FC = () => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; mode?: string }>>([
    {
      sender: 'ai',
      text: `Hello! I am **Synex Intelligence**, your enterprise AI Copilot.\n\nI have live visibility into all installed Industry Packs (Healthcare, Education, CRM, Finance, HR, POS). How can I assist you today?`,
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [selectedMode, setSelectedMode] = useState<'general' | 'sql' | 'summary' | 'automation'>('general');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = customPrompt || inputPrompt;
    if (!promptToSend.trim() || isLoading) return;

    const userMsg = { sender: 'user' as const, text: promptToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputPrompt('');
    setIsLoading(true);

    try {
      const res = await apiService.queryCopilot(promptToSend, selectedMode, 'Global OS');
      setMessages((prev) => [...prev, { sender: 'ai', text: res.reply || 'No response returned.', mode: selectedMode }]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: `⚠️ Error querying Gemini AI Copilot: ${e.message || 'API connection failed.'}` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    { label: 'Generate Hospital Patients SQL', mode: 'sql' as const, prompt: 'Write a SQL query to select all Critical patients in ICU wards with their assigned primary physician.' },
    { label: 'Summarize Q2 Revenue & Margin', mode: 'summary' as const, prompt: 'Summarize the Q2 financial audit showing revenue, tax compliance, and net profit margins.' },
    { label: 'Suggest Emergency Triage Workflow', mode: 'automation' as const, prompt: 'Suggest a Zapier/n8n style automation workflow for ER Patient Triage and doctor notification.' },
  ];

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      {/* Top Header */}
      <div className="p-3 sm:p-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-white leading-tight truncate">Synex Intelligence Copilot</h1>
            <p className="text-[11px] text-slate-400 truncate">Powered by Gemini 3.6 Flash AI Engine</p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs overflow-x-auto no-scrollbar max-w-full">
          <button
            onClick={() => setSelectedMode('general')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap ${selectedMode === 'general' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
          >
            Insights
          </button>
          <button
            onClick={() => setSelectedMode('sql')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap ${selectedMode === 'sql' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
          >
            SQL Gen
          </button>
          <button
            onClick={() => setSelectedMode('summary')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap ${selectedMode === 'summary' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
          >
            Summary
          </button>
          <button
            onClick={() => setSelectedMode('automation')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap ${selectedMode === 'automation' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
          >
            Automation
          </button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <Sparkles className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-2xl p-4 rounded-2xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none space-y-2'
              }`}
            >
              <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 border border-slate-700">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-400 font-mono animate-pulse">
              Synex Intelligence reasoning with Gemini 3.6 Flash...
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompt Chips */}
      <div className="px-6 py-2 border-t border-slate-800/80 bg-slate-950 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedMode(p.mode);
              handleSend(p.prompt);
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 whitespace-nowrap transition-all"
          >
            ⚡ {p.label}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            placeholder="Ask Synex Copilot (e.g. Generate P&L report summary, write SQL)..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            className="w-full pl-4 pr-12 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={isLoading || !inputPrompt.trim()}
            className="absolute right-2 p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
