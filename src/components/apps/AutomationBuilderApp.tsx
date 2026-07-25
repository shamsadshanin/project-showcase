import React, { useState } from 'react';
import {
  GitFork,
  Play,
  Plus,
  Trash2,
  Sparkles,
  Bell,
  Filter,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
  Database,
  Mail,
  MessageSquare
} from 'lucide-react';
import { Workflow, WorkflowNode } from '../../types/os';
import { apiService } from '../../services/api';

interface AutomationBuilderAppProps {
  workflows: Workflow[];
}

export const AutomationBuilderApp: React.FC<AutomationBuilderAppProps> = ({ workflows }) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow>(workflows[0] || {
    id: 'wf-demo',
    name: 'Patient Triage & Emergency Dispatch',
    active: true,
    executionCount: 84,
    nodes: [
      { id: '1', type: 'trigger', title: 'New Patient Triage (Critical)', description: 'Fires when patient triage is set to Critical', icon: 'Zap', config: {}, position: { x: 50, y: 100 } },
      { id: '2', type: 'filter', title: 'Filter ICU Bed Availability', description: 'Checks if ICU Beds > 0', icon: 'Filter', config: {}, position: { x: 300, y: 100 } },
      { id: '3', type: 'ai', title: 'AI EHR Clinical Summary', description: 'Summarizes past allergies & medical history', icon: 'Sparkles', config: {}, position: { x: 550, y: 100 } },
      { id: '4', type: 'notification', title: 'Notify Duty Doctor & Nurse', description: 'Send push notification to ER Mobile App', icon: 'Bell', config: {}, position: { x: 800, y: 100 } },
    ],
    edges: [],
  });

  const [isRunning, setIsRunning] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<any[]>([]);

  const handleTestRun = async () => {
    setIsRunning(true);
    setExecutionLogs([]);
    try {
      const res = await apiService.runWorkflow(selectedWorkflow.id, { sampleEvent: 'PATIENT_TRIAGE_CRITICAL' });
      setExecutionLogs(res.logs || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  };

  const handleAddNode = (type: 'trigger' | 'filter' | 'action' | 'ai' | 'notification') => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type,
      title: `New ${type.toUpperCase()} Step`,
      description: 'Configured automated action step',
      icon: type === 'ai' ? 'Sparkles' : 'Zap',
      config: {},
      position: { x: (selectedWorkflow.nodes.length + 1) * 200, y: 100 },
    };

    setSelectedWorkflow({
      ...selectedWorkflow,
      nodes: [...selectedWorkflow.nodes, newNode],
    });
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      {/* Top Header */}
      <div className="p-3 sm:p-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold shrink-0">
            <GitFork className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-white leading-tight truncate">Automation Engine (n8n / Zapier)</h1>
            <p className="text-[11px] text-slate-400 truncate">Visual low-code workflow automation builder</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleTestRun}
            disabled={isRunning}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition-all active:scale-95 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            {isRunning ? 'Running Simulation...' : 'Test Run Workflow'}
          </button>
        </div>
      </div>

      {/* Main Studio Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Visual Node Graph Canvas */}
        <div className="flex-1 flex flex-col p-4 sm:p-6 overflow-auto bg-slate-950 relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-xs sm:text-sm font-bold text-white truncate">{selectedWorkflow.name}</h2>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button onClick={() => handleAddNode('filter')} className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 whitespace-nowrap">
                + Add Filter
              </button>
              <button onClick={() => handleAddNode('ai')} className="px-2.5 py-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-800 text-xs text-blue-300 border border-blue-500/30 whitespace-nowrap">
                + Add AI Step
              </button>
              <button onClick={() => handleAddNode('notification')} className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 whitespace-nowrap">
                + Add Action
              </button>
            </div>
          </div>

          {/* Node Cards Horizontal Flow */}
          <div className="flex items-center gap-4 py-8 overflow-x-auto custom-scrollbar">
            {selectedWorkflow.nodes.map((node, index) => (
              <React.Fragment key={node.id}>
                <div className="w-64 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 shadow-xl space-y-2 shrink-0 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                      Step {index + 1} • {node.type}
                    </span>
                    <Zap className="w-4 h-4 text-purple-400" />
                  </div>
                  <h3 className="text-xs font-bold text-white">{node.title}</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{node.description}</p>
                </div>

                {index < selectedWorkflow.nodes.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-purple-500 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Execution Logs Drawer */}
          {executionLogs.length > 0 && (
            <div className="mt-8 p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Workflow Execution Completed Successfully
              </div>
              <div className="space-y-1.5">
                {executionLogs.map((log: any, idx: number) => (
                  <div key={idx} className="flex items-center gap-3 text-xs font-mono text-slate-300">
                    <span className="text-slate-500">[{log.step}]</span>
                    <span className="text-purple-400">{log.type}:</span>
                    <span>{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
