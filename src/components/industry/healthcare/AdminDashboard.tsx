import React, { useState } from 'react';
import { 
  Users, 
  Bed, 
  TrendingUp, 
  AlertCircle,
  Activity,
  Calendar,
  ChevronRight,
  UserPlus,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Search,
  MoreVertical,
  Trash2,
  CheckCircle2,
  Plus
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [showUserModal, setShowUserModal] = useState(false);
  const [view, setView] = useState<'stats' | 'users'>('stats');

  const stats = [
    { label: 'Total Inpatients', value: '142', sub: '160 Beds Total', change: '+12', trend: 'up' },
    { label: 'Average Occupancy', value: '88.7%', sub: 'Target 85%', change: '+3.2%', trend: 'up' },
    { label: 'Today Revenue', value: '$42,850', sub: 'Projected $45k', change: '-4%', trend: 'down' },
    { label: 'Emergency Alerts', value: '03', sub: 'Active Critical', change: '0', trend: 'neutral' },
  ];

  const users = [
    { name: 'Dr. Sarah Jenkins', role: 'Doctor', dept: 'Cardiology', status: 'Active', id: 'DOC-001' },
    { name: 'Nurse Elena Rostova', role: 'Nurse', dept: 'ICU Floor 2', status: 'Active', id: 'NRS-042' },
    { name: 'Marcus Sterling', role: 'Patient', dept: 'OPD', status: 'Inactive', id: 'PAT-8092' },
    { name: 'James Wilson', role: 'Accountant', dept: 'Finance', status: 'Active', id: 'ACC-005' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">Hospital Command Center</h1>
          <p className="text-xs text-slate-500">Live operational oversight for Synex General Hospital</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setView(view === 'stats' ? 'users' : 'stats')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              view === 'users' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Users className="w-4 h-4" />
            {view === 'users' ? 'Back to Analytics' : 'User Management'}
          </button>
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Duty Roster
          </button>
        </div>
      </div>

      {view === 'stats' ? (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 shadow-lg group hover:border-blue-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400 group-hover:text-slate-300">{stat.label}</span>
                  {stat.trend === 'up' && <ArrowUpRight className="w-4 h-4 text-emerald-400" />}
                  {stat.trend === 'down' && <ArrowDownRight className="w-4 h-4 text-red-400" />}
                </div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-white">{stat.value}</h3>
                  <span className={`text-[10px] font-bold ${stat.trend === 'up' ? 'text-emerald-400' : stat.trend === 'down' ? 'text-red-400' : 'text-slate-500'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Department Performance */}
            <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Departmental Workload</h3>
                <button className="text-[10px] font-bold text-blue-400 hover:underline">View Analytics</button>
              </div>
              <div className="space-y-4">
                {[
                  { dept: 'Emergency & Trauma', load: 92, staff: 24, status: 'Critical' },
                  { dept: 'Cardiology', load: 78, staff: 18, status: 'Stable' },
                  { dept: 'Orthopedics', load: 45, staff: 12, status: 'Stable' },
                  { dept: 'Neurology', load: 84, staff: 14, status: 'Busy' },
                ].map((d, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">{d.dept}</span>
                      <span className="text-slate-500">{d.load}% Capacity</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          d.load > 90 ? 'bg-red-500' : d.load > 70 ? 'bg-amber-500' : 'bg-emerald-500'
                        }`} 
                        style={{ width: `${d.load}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Emergency Feed */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Emergency Feed</h3>
                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              </div>
              <div className="space-y-3">
                {[
                  { time: '12:45 PM', event: 'Ambulance Inbound', desc: 'Cardiac arrest (Male, 54)', priority: 'High' },
                  { time: '12:10 PM', event: 'OR-2 Ready', desc: 'Emergency Appendectomy', priority: 'Medium' },
                  { time: '11:55 AM', event: 'Lab Alert', desc: 'Critical WBC count: PAT-8091', priority: 'High' },
                ].map((e, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800/50 space-y-1">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold text-blue-400">{e.time}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-black ${
                        e.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {e.priority}
                      </span>
                    </div>
                    <h4 className="text-[11px] font-bold text-white">{e.event}</h4>
                    <p className="text-[10px] text-slate-500">{e.desc}</p>
                  </div>
                ))}
              </div>
              <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[10px] font-bold transition-all">
                Open Global Incident Wall
              </button>
            </div>
          </div>
        </>
      ) : (
        /* User Management View */
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">RBAC Staff Directory</h3>
                  <p className="text-[10px] text-slate-500">Manage stakeholder credentials and permissions</p>
                </div>
              </div>
              <button 
                onClick={() => setShowUserModal(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black transition-all flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                Create Stakeholder
              </button>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-2xl">
              <Search className="w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Filter by name, role, or ID..." 
                className="bg-transparent border-none focus:outline-none text-xs text-slate-300 placeholder-slate-700 w-full"
              />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/50 text-slate-500 uppercase text-[10px] font-black tracking-widest border-b border-slate-800">
                  <tr>
                    <th className="p-4">Entity/Name</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {users.map((user, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 border border-slate-700">
                            {user.name.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-slate-200">{user.name}</p>
                            <p className="text-[9px] text-slate-500 font-mono tracking-tighter">{user.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                          user.role === 'Admin' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                          user.role === 'Doctor' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                          'bg-slate-500/10 text-slate-400 border-slate-500/20'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 font-medium">{user.dept}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                          <span className="text-[10px] text-slate-500">{user.status}</span>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Stakeholder Creation Modal Overlay */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-500" />
                Provision New Stakeholder
              </h3>
              <button 
                onClick={() => setShowUserModal(false)}
                className="p-1 hover:bg-slate-800 rounded-lg text-slate-500"
              >
                <Plus className="w-5 h-5 rotate-45" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" placeholder="e.g. Dr. John Doe" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Role</label>
                  <select className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white appearance-none">
                    <option>Doctor</option>
                    <option>Nurse</option>
                    <option>Accountant</option>
                    <option>Pathologist</option>
                    <option>Marketing</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Department Assignment</label>
                <input type="text" className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" placeholder="e.g. Cardiology, Radiology..." />
              </div>
              <div className="p-4 rounded-2xl bg-blue-600/10 border border-blue-500/20 space-y-2">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-[11px]">
                  <ShieldCheck className="w-4 h-4" /> Security Notice
                </div>
                <p className="text-[10px] text-blue-300 leading-relaxed">
                  Upon creation, the stakeholder will be issued a temporary access token. Initial password will default to "synexos123" and must be changed on first login.
                </p>
              </div>
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setShowUserModal(false)}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-black transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowUserModal(false)}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black transition-all"
                >
                  Issue Credentials
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

