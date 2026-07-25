import React from 'react';
import { 
  Building2, 
  Users, 
  Activity, 
  MapPin, 
  Phone, 
  ArrowUpRight, 
  ChevronRight,
  Stethoscope,
  Video,
  Database
} from 'lucide-react';

export const RuralHealthPortal: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-cyan-400" />
            Rural Health & Polli-Doctor Network
          </h1>
          <p className="text-xs text-slate-500">Primary healthcare access for rural communities | Tele-Consultation Hub</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20">
            <Video className="w-4 h-4" />
            Launch Tele-Clinic
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-1 p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Hubs</h3>
          <div className="space-y-2">
            {[
              { name: 'Gazipur Hub', status: 'Online', staff: 12 },
              { name: 'Sylhet Outreach', status: 'Online', staff: 8 },
              { name: 'Bogura Clinic', status: 'Offline', staff: 5 },
            ].map((hub, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800/50">
                <span className="text-[11px] font-bold text-white">{hub.name}</span>
                <span className={`w-2 h-2 rounded-full ${hub.status === 'Online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-700'}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div className="p-2 w-fit rounded-lg bg-cyan-500/10 text-cyan-400 mb-3">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Rural Patients Reached</p>
              <h3 className="text-2xl font-black text-white">4,820</h3>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div className="p-2 w-fit rounded-lg bg-blue-500/10 text-blue-400 mb-3">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Tele-Consults Completed</p>
              <h3 className="text-2xl font-black text-white">1,240</h3>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div className="p-2 w-fit rounded-lg bg-purple-500/10 text-purple-400 mb-3">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Cloud Referrals</p>
              <h3 className="text-2xl font-black text-white">184</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Referral Queue */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <ArrowUpRight className="w-5 h-5 text-cyan-400" />
              Incoming Cloud Referrals
            </h3>
            <button className="text-[10px] font-bold text-cyan-400 hover:underline">Manage Referrals</button>
          </div>
          <div className="space-y-3">
            {[
              { id: 'REF-001', from: 'Polli-Dr. Karim (Bogra)', patient: 'Ayesha Khatun', case: 'Severe Abdominal Pain', date: '20m ago', priority: 'STAT' },
              { id: 'REF-002', from: 'Polli-Dr. Rahim (Gazipur)', patient: 'Abul Kashem', case: 'Chronic Respiratory Issue', date: '1h ago', priority: 'Routine' },
              { id: 'REF-003', from: 'Sylhet Outreach Center', patient: 'Mariam Begum', case: 'Pregnancy Consultation', date: '3h ago', priority: 'Routine' },
            ].map((ref, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-950 border border-slate-800/60 hover:border-cyan-500/30 transition-all flex items-center justify-between group">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-black text-white">{ref.patient}</h4>
                    {ref.priority === 'STAT' && <span className="px-1.5 py-0.5 rounded bg-red-500 text-[8px] font-black text-white uppercase animate-pulse">STAT</span>}
                  </div>
                  <p className="text-[10px] text-slate-500 italic">Case: {ref.case}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">From: {ref.from} • {ref.date}</p>
                </div>
                <button className="p-2 bg-slate-800 hover:bg-cyan-600 text-slate-400 hover:text-white rounded-lg transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Community Outreach Map Placeholder */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl relative overflow-hidden group">
          <div className="flex items-center justify-between relative z-10">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Geographic Outreach
            </h3>
          </div>
          <div className="aspect-square sm:aspect-auto sm:h-64 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center relative overflow-hidden">
            <Activity className="w-16 h-16 text-slate-800 group-hover:text-cyan-500/20 transition-all duration-1000 scale-150" />
            <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-pulse" />
            <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-pulse delay-300" />
            <div className="absolute top-1/2 right-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-pulse delay-700" />
            <span className="text-[10px] font-bold text-slate-600 relative z-10">Live Patient Geographic Distribution Map</span>
          </div>
          <div className="pt-2 flex justify-between items-center text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Active Service</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-700" /> Pending Expansion</span>
          </div>
        </div>
      </div>
    </div>
  );
};
