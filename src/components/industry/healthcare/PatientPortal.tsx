import React from 'react';
import { 
  Calendar, 
  FileText, 
  Receipt, 
  Activity,
  Download,
  CreditCard,
  MessageSquare,
  Clock,
  ArrowRight
} from 'lucide-react';

export const PatientPortal: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-emerald-600/20 to-blue-600/20 border border-emerald-500/20 shadow-2xl">
        <div className="relative z-10 space-y-2">
          <h1 className="text-2xl font-black text-white">Hello, Eleanor!</h1>
          <p className="text-sm text-slate-300 max-w-lg">
            Welcome to your personal health dashboard. Your next appointment with Dr. Jenkins is scheduled for tomorrow at 09:00 AM.
          </p>
          <div className="pt-4 flex flex-wrap gap-3">
            <button className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black transition-all flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Book New Appointment
            </button>
            <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-black transition-all backdrop-blur-md flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Message Care Team
            </button>
          </div>
        </div>
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full" />
        <div className="absolute bottom-0 left-1/3 translate-y-12 w-48 h-48 bg-blue-500/10 blur-[60px] rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Reports */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              Medical Reports
            </h3>
            <button className="text-[10px] font-bold text-emerald-400 hover:underline">View All Records</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Complete Blood Count', date: 'Jul 20, 2026', type: 'Pathology', status: 'Final' },
              { title: 'Chest X-Ray Digital', date: 'Jul 18, 2026', type: 'Radiology', status: 'Final' },
              { title: 'Lipid Profile', date: 'Jun 15, 2026', type: 'Pathology', status: 'Historical' },
              { title: 'ECG Report', date: 'May 12, 2026', type: 'Cardiology', status: 'Historical' },
            ].map((rep, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-xl bg-slate-800 group-hover:bg-emerald-600/20 transition-colors">
                    <FileText className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
                  </div>
                  <button className="p-1.5 text-slate-500 hover:text-white transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                <h4 className="text-xs font-bold text-white">{rep.title}</h4>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] text-slate-500">{rep.date} • {rep.type}</p>
                  <span className="text-[9px] font-black text-emerald-400 uppercase">{rep.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial & Appointments */}
        <div className="space-y-8">
          {/* Outstanding Bill */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl border-l-4 border-l-amber-500">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pending Bill</h3>
              <Receipt className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <p className="text-3xl font-black text-white">$420.00</p>
              <p className="text-[10px] text-slate-500 mt-1">Due Date: Jul 28, 2026</p>
            </div>
            <button className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2">
              <CreditCard className="w-4 h-4" />
              Pay Now
            </button>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">Health Utilities</h3>
            <div className="space-y-2">
              {[
                { label: 'View Prescriptions', icon: Activity, color: 'text-blue-400' },
                { label: 'Insurance Details', icon: CreditCard, color: 'text-purple-400' },
                { label: 'Visit History', icon: Clock, color: 'text-orange-400' },
              ].map((link, i) => (
                <button key={i} className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <link.icon className={`w-5 h-5 ${link.color}`} />
                    <span className="text-xs font-bold text-slate-300 group-hover:text-white">{link.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-all group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
