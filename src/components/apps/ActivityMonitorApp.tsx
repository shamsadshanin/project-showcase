import React, { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Shield, XCircle, RefreshCw } from 'lucide-react';
import { apiService } from '../../services/api';

export const ActivityMonitorApp: React.FC = () => {
  const [stats, setStats] = useState<any>({
    cpuLoad: '12.4',
    ramUsedMB: 220,
    ramTotalMB: 4096,
    activeProcesses: [
      { pid: 1001, name: 'synex_kernel_core', type: 'System', cpu: 1.2, memory: 42, status: 'Running' },
      { pid: 1002, name: 'express_api_gateway', type: 'System', cpu: 0.8, memory: 36, status: 'Running' },
      { pid: 1003, name: 'marketplace_pack_loader', type: 'Pack', cpu: 0.1, memory: 28, status: 'Idle' },
      { pid: 1004, name: 'gemini_ai_copilot_service', type: 'Worker', cpu: 2.4, memory: 84, status: 'Running' },
    ],
    auditLogs: [],
  });

  const fetchStats = () => {
    apiService.getSystemStats().then((data) => {
      setStats(data);
    });
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">Activity Monitor & Process Diagnostics</h1>
            <p className="text-[11px] text-slate-400">Real-time OS CPU, RAM, and Process Manager</p>
          </div>
        </div>

        <button onClick={fetchStats} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {/* Load Gauges */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><Cpu className="w-4 h-4 text-blue-400" /> CPU Usage</span>
              <span className="font-mono text-white font-bold">{stats.cpuLoad}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${stats.cpuLoad}%` }} />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><HardDrive className="w-4 h-4 text-purple-400" /> RAM Memory</span>
              <span className="font-mono text-white font-bold">{stats.ramUsedMB} MB / {stats.ramTotalMB} MB</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${(stats.ramUsedMB / stats.ramTotalMB) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Active Processes Table */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Active Kernel Processes</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">PID</th>
                  <th className="p-3">Process Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">CPU %</th>
                  <th className="p-3">RAM (MB)</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {stats.activeProcesses.map((proc: any) => (
                  <tr key={proc.pid} className="hover:bg-slate-800/40">
                    <td className="p-3 text-blue-400 font-bold">{proc.pid}</td>
                    <td className="p-3 font-bold text-white font-sans">{proc.name}</td>
                    <td className="p-3">{proc.type}</td>
                    <td className="p-3">{proc.cpu}%</td>
                    <td className="p-3">{proc.memory} MB</td>
                    <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">{proc.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
