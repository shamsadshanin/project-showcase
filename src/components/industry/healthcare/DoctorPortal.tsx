import React from 'react';
import { 
  Users, 
  FileText, 
  Clock, 
  Search,
  Plus,
  Stethoscope,
  Pill,
  Thermometer,
  Calendar,
  Activity
} from 'lucide-react';

export const DoctorPortal: React.FC = () => {
  const appointments = [
    { time: '09:00 AM', name: 'Eleanor Vance', age: 42, type: 'Follow-up', status: 'In Waiting' },
    { time: '09:30 AM', name: 'Marcus Sterling', age: 58, type: 'Initial Consult', status: 'Confirmed' },
    { time: '10:15 AM', name: 'Amara Okafor', age: 29, type: 'Lab Review', status: 'Arrived' },
    { time: '11:00 AM', name: 'David Chen', age: 65, type: 'Surgery Prep', status: 'Confirmed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">Physician Workspace</h1>
          <p className="text-xs text-slate-500">Dr. Sarah Jenkins | Senior Cardiologist</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            My Schedule
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Appointments Queue */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              Today's Queue
            </h3>
            <span className="text-[10px] bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full font-bold">4 Pending</span>
          </div>
          <div className="space-y-2">
            {appointments.map((apt, i) => (
              <div key={i} className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-blue-400">{apt.time}</span>
                  <span className={`text-[9px] font-bold ${
                    apt.status === 'In Waiting' ? 'text-amber-400' : apt.status === 'Arrived' ? 'text-emerald-400' : 'text-slate-500'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">{apt.name}</h4>
                <p className="text-[10px] text-slate-500">{apt.age} yrs • {apt.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Detail View / EMR Interface */}
        <div className="lg:col-span-3 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-xl font-bold border border-slate-700">
                  EV
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">Eleanor Vance</h2>
                    <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold border border-red-500/30">CRITICAL</span>
                  </div>
                  <p className="text-xs text-slate-500">ID: PAT-8091 • Female • 42 yrs • Blood: O+</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition-colors">
                  <FileText className="w-4 h-4" />
                </button>
                <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-800/50">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <Thermometer className="w-3 h-3" /> Temp
                </div>
                <p className="text-sm font-bold text-white">98.6°F</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <Activity className="w-3 h-3" /> BP
                </div>
                <p className="text-sm font-bold text-white">128/84</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <Activity className="w-3 h-3" /> Heart Rate
                </div>
                <p className="text-sm font-bold text-emerald-400">72 BPM</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <Activity className="w-3 h-3" /> SPO2
                </div>
                <p className="text-sm font-bold text-white">98%</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Prescriptions</h3>
                <button className="text-[10px] font-bold text-blue-400 flex items-center gap-1">
                  <Pill className="w-3 h-3" /> Add Medication
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { med: 'Lisinopril 10mg', freq: 'Once Daily', duration: '30 Days', status: 'Active' },
                  { med: 'Metformin 500mg', freq: 'Twice Daily', duration: '60 Days', status: 'Active' },
                ].map((m, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50 border border-slate-800/50">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                        <Pill className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-white">{m.med}</h4>
                        <p className="text-[10px] text-slate-500">{m.freq} • {m.duration}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-bold">{m.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Consultation Notes</h3>
              <textarea 
                className="w-full h-32 p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none placeholder-slate-700"
                placeholder="Start typing clinical findings, assessment, and plan..."
              />
              <div className="flex justify-end mt-4">
                <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black transition-all">
                  Sign & Finalize Record
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
