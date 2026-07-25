import React from 'react';
import { 
  Activity, 
  Thermometer, 
  Clock, 
  AlertCircle,
  ClipboardCheck,
  Stethoscope,
  MapPin,
  CheckCircle2,
  Bell
} from 'lucide-react';

export const NurseStation: React.FC = () => {
  const floorPatients = [
    { id: 'PAT-8091', name: 'Eleanor Vance', room: 'ICU-B04', status: 'Critical', vitals: 'Unstable' },
    { id: 'PAT-8092', name: 'Marcus Sterling', room: 'Ward-202', status: 'Stable', vitals: 'Normal' },
    { id: 'PAT-8093', name: 'Amara Okafor', room: 'Ward-205', status: 'Observation', vitals: 'Normal' },
    { id: 'PAT-8095', name: 'Julian Grey', room: 'ICU-B01', status: 'Critical', vitals: 'Monitoring' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-purple-400" />
            Floor 2 | Nurse Station
          </h1>
          <p className="text-xs text-slate-500">Active Shift: Morning (07:00 - 15:00) | Head Nurse: Elena Rostova</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Duty Alert
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ward Overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Patient Monitoring Grid</h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <span className="w-2 h-2 rounded-full bg-red-500" /> Critical
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Stable
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {floorPatients.map((pt, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-lg group hover:border-purple-500/30 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${pt.status === 'Critical' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white">{pt.name}</h4>
                      <p className="text-[10px] text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {pt.room}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${
                    pt.status === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {pt.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/50 flex flex-col items-center gap-1">
                    <Thermometer className="w-3 h-3 text-slate-500" />
                    <span className="text-[10px] font-bold text-white">98.4°F</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/50 flex flex-col items-center gap-1">
                    <Activity className="w-3 h-3 text-slate-500" />
                    <span className="text-[10px] font-bold text-white">124/80</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800/50 flex flex-col items-center gap-1">
                    <Activity className="w-3 h-3 text-slate-500" />
                    <span className="text-[10px] font-bold text-emerald-400">74 BPM</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 rounded-lg transition-all">
                    Chart Vitals
                  </button>
                  <button className="flex-1 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-[10px] font-bold text-purple-400 rounded-lg transition-all">
                    Meds Log
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task List & Shift Handover */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              Pending Tasks
            </h3>
            <div className="space-y-3">
              {[
                { task: 'Administer IV Antibiotics', patient: 'EV - ICU-B04', time: '13:00', done: false },
                { task: 'Post-Op Observation', patient: 'MS - Ward-202', time: '13:15', done: true },
                { task: 'Collect Lab Sample', patient: 'AO - Ward-205', time: '13:30', done: false },
                { task: 'Discharge Vitals Check', patient: 'DC - Home', time: '14:00', done: false },
              ].map((t, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <button className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      t.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-700 hover:border-purple-500'
                    }`}>
                      {t.done && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <div>
                      <p className={`text-[11px] font-bold ${t.done ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                        {t.task}
                      </p>
                      <p className="text-[10px] text-slate-500">{t.patient} • {t.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-[10px] font-bold transition-all">
              Initiate Shift Handover
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-purple-600/10 border border-purple-500/20 space-y-3">
            <h3 className="text-xs font-bold text-purple-400 flex items-center gap-2 uppercase tracking-widest">
              <AlertCircle className="w-4 h-4" />
              Floor Protocol
            </h3>
            <p className="text-[10px] text-purple-300 leading-relaxed">
              Standardized nursing protocols for ICU vitals monitoring: Checks every 15 minutes required for patient PAT-8091. Log all IV changes immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
