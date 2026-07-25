import React from 'react';
import { 
  Share2, 
  Users, 
  TrendingUp, 
  HeartHandshake, 
  Target, 
  Megaphone,
  BarChart3,
  Calendar,
  Plus,
  ArrowUpRight
} from 'lucide-react';

export const MarketingPortal: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
            <Share2 className="w-6 h-6 text-orange-400" />
            Growth & Patient Experience
          </h1>
          <p className="text-xs text-slate-500">Managing outreach, health awareness campaigns, and corporate relations</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Active Campaigns</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">12</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +2
            </span>
          </div>
          <p className="text-[10px] text-slate-500 italic">Targeting Corporate Health Checks</p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Lead Conversion</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">24.8%</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +3.1%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 italic">Higher conversion on Free Screenings</p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Patient NPS</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">4.8 / 5</h3>
            <span className="text-[10px] text-slate-400 font-bold">Industry Leader</span>
          </div>
          <p className="text-[10px] text-slate-500 italic">Based on 1,240 weekly reviews</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign List */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-400" />
              Outreach Performance
            </h3>
            <button className="text-[10px] font-bold text-orange-400 hover:underline">Full Analytics</button>
          </div>
          
          <div className="space-y-4">
            {[
              { name: 'Diabetes Awareness Drive', channel: 'Social/Email', reach: '12k', conversion: '8.2%', status: 'Active' },
              { name: 'Corporate Wellness: Apex Corp', channel: 'Direct Sales', reach: '450', conversion: '64%', status: 'Negotiating' },
              { name: 'Summer Child Vaccination', channel: 'SMS Blast', reach: '8.5k', conversion: '12%', status: 'Completed' },
              { name: 'Senior Cardiac Checkups', channel: 'Offline/Print', reach: '2.1k', conversion: '4.5%', status: 'Active' },
            ].map((c, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800/60 flex items-center justify-between group hover:border-orange-500/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white">{c.name}</h4>
                    <p className="text-[10px] text-slate-500">{c.channel} • Reach: {c.reach}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-black text-white">{c.conversion}</p>
                  <span className={`text-[9px] font-bold uppercase ${
                    c.status === 'Active' ? 'text-emerald-400' : 'text-slate-500'
                  }`}>
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Monitor */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-emerald-400" />
            Patient Experience
          </h3>
          <div className="space-y-4">
            {[
              { user: 'John D.', rating: 5, comment: 'Dr. Jenkins was exceptional. The staff was very polite.', date: '1h ago' },
              { user: 'Sarah K.', rating: 4, comment: 'Wait time was a bit long, but medical care was top-notch.', date: '4h ago' },
              { user: 'Mark R.', rating: 5, comment: 'Clean facility and very efficient billing process.', date: 'Yesterday' },
            ].map((f, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-white">{f.user}</span>
                  <span className="text-[9px] text-slate-500">{f.date}</span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className={`text-[10px] ${j < f.rating ? 'text-amber-400' : 'text-slate-700'}`}>★</span>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed italic">"{f.comment}"</p>
              </div>
            ))}
          </div>
          <button className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[10px] font-bold transition-all mt-2">
            Reply to Reviews
          </button>
        </div>
      </div>
    </div>
  );
};
