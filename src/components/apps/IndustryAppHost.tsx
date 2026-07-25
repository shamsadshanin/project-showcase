import React, { useState } from 'react';
import {
  Stethoscope,
  School,
  ChefHat,
  TrendingUp,
  Briefcase,
  Receipt,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Users,
  DollarSign,
  Activity,
  BarChart3,
  Filter,
  ArrowUpRight,
  Bed,
  FileText,
  Building,
  UserCheck
} from 'lucide-react';
import { IndustryPack } from '../../types/os';
import { HealthcareApp } from '../industry/healthcare/HealthcareApp';

interface IndustryAppHostProps {
  pack: IndustryPack;
}

export const IndustryAppHost: React.FC<IndustryAppHostProps> = ({ pack }) => {
  if (pack.id === 'pack-healthcare') {
    return <HealthcareApp pack={pack} />;
  }

  const [activeTab, setActiveTab] = useState<'dashboard' | 'data' | 'workflows'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [patientStatus, setPatientStatus] = useState<string>('All');

  // Healthcare Specific State
  const [patients, setPatients] = useState(pack.tables[0]?.rows || [
    { patient_id: 'PAT-8091', name: 'Eleanor Vance', age: 42, gender: 'Female', blood_type: 'O+', triage_status: 'Critical', primary_physician: 'Dr. Sarah Jenkins', room_bed: 'ICU-B04' },
    { patient_id: 'PAT-8092', name: 'Marcus Sterling', age: 58, gender: 'Male', blood_type: 'A-', triage_status: 'Stable', primary_physician: 'Dr. Aris Thorne', room_bed: 'Ward-202' },
    { patient_id: 'PAT-8093', name: 'Amara Okafor', age: 29, gender: 'Female', blood_type: 'B+', triage_status: 'Observation', primary_physician: 'Dr. Sarah Jenkins', room_bed: 'OPD-03' },
  ]);

  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientTriage, setNewPatientTriage] = useState('Stable');

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName) return;
    const newPt = {
      patient_id: `PAT-${Math.floor(8000 + Math.random() * 1000)}`,
      name: newPatientName,
      age: Math.floor(20 + Math.random() * 50),
      gender: 'Unspecified',
      blood_type: 'O+',
      triage_status: newPatientTriage,
      primary_physician: 'Dr. Sarah Jenkins',
      room_bed: newPatientTriage === 'Critical' ? 'ICU-B08' : 'Ward-104',
    };
    setPatients([newPt, ...patients]);
    setNewPatientName('');
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      {/* App Top Bar */}
      <div className="p-3 sm:p-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-white leading-tight truncate">{pack.name} Application</h1>
            <p className="text-[11px] text-slate-400 truncate">{pack.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Live Command
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'data' ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Database Records
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {/* Metric Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pack.metrics.map((m, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-lg">
              <div className="text-xs text-slate-400 font-medium">{m.label}</div>
              <div className="text-2xl font-extrabold text-white tracking-tight">{m.value}</div>
              <div className="text-xs text-emerald-400 font-medium">{m.change}</div>
            </div>
          ))}
        </div>

        {/* HEALTHCARE SPECIFIC VIEW */}
        {pack.id === 'pack-healthcare' && (
          <div className="space-y-6">
            {/* Action Bar & Quick Patient Intake */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <form onSubmit={handleAddPatient} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
                <input
                  type="text"
                  placeholder="New Patient Name..."
                  value={newPatientName}
                  onChange={(e) => setNewPatientName(e.target.value)}
                  className="px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
                />
                <select
                  value={newPatientTriage}
                  onChange={(e) => setNewPatientTriage(e.target.value)}
                  className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="Critical">Critical (ICU)</option>
                  <option value="Stable">Stable (Ward)</option>
                  <option value="Observation">Observation</option>
                </select>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shrink-0">
                  + Intake Patient
                </button>
              </form>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>ICU Capacity: 88%</span>
              </div>
            </div>

            {/* Patients Table */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Patient Triage & EHR Roster</h3>
                <span className="text-xs text-slate-500">{patients.length} Registered Patients</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="p-3">Patient ID</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Age/Gender</th>
                      <th className="p-3">Blood Type</th>
                      <th className="p-3">Triage Status</th>
                      <th className="p-3">Primary Physician</th>
                      <th className="p-3">Bed Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {patients.map((pt: any) => (
                      <tr key={pt.patient_id} className="hover:bg-slate-800/40 transition-all">
                        <td className="p-3 font-mono font-semibold text-blue-400">{pt.patient_id}</td>
                        <td className="p-3 font-bold text-white">{pt.name}</td>
                        <td className="p-3">{pt.age} yrs • {pt.gender}</td>
                        <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-bold">{pt.blood_type}</span></td>
                        <td className="p-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            pt.triage_status === 'Critical'
                              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                              : pt.triage_status === 'Observation'
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          }`}>
                            {pt.triage_status}
                          </span>
                        </td>
                        <td className="p-3">{pt.primary_physician}</td>
                        <td className="p-3 font-mono text-slate-300">{pt.room_bed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* GENERIC VIEW FOR OTHER PACKS */}
        {pack.id !== 'pack-healthcare' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white">Active Module Data Feed</h3>
              {pack.tables[0]?.rows ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                      <tr>
                        {pack.tables[0].columns.map((c) => (
                          <th key={c.name} className="p-3">{c.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {pack.tables[0].rows.map((row: any, idx: number) => (
                        <tr key={idx} className="hover:bg-slate-800/40">
                          {pack.tables[0].columns.map((c) => (
                            <td key={c.name} className="p-3">{String(row[c.name] ?? '')}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-slate-400">Live dataset syncing from SynexOS Microkernel Database Engine...</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
