import React from 'react';
import { 
  Receipt, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  Search,
  Filter,
  CreditCard,
  Building,
  UserCheck
} from 'lucide-react';

export const AccountantPortal: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">Finance & Accounts</h1>
          <p className="text-xs text-slate-500">Managing medical billing, insurance claims, and payroll</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export PL
          </button>
          <button className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Process Payroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Accounts Receivable</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">$184,200</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +8.4%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 italic">42 pending insurance claims</p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Medical Billing Today</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">$22,450</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +14.2%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 italic">328 OPD consultations processed</p>
        </div>
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Operating Expenses</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white">$64,800</h3>
            <span className="text-[10px] text-red-400 font-bold flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3" /> +2.1%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 italic">Medical supplies & electricity spike</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Invoices */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Receipt className="w-5 h-5 text-amber-400" />
              Recent Medical Invoices
            </h3>
            <div className="flex gap-2">
              <button className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded text-slate-400">
                <Filter className="w-4 h-4" />
              </button>
              <button className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded text-slate-400">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-500 uppercase text-[10px] font-black tracking-widest border-b border-slate-800">
                <tr>
                  <th className="p-3">Inv ID</th>
                  <th className="p-3">Patient/Entity</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {[
                  { id: 'INV-8021', name: 'Eleanor Vance', amount: 1240.50, method: 'Insurance', status: 'Pending' },
                  { id: 'INV-8022', name: 'Marcus Sterling', amount: 480.00, method: 'Cash', status: 'Paid' },
                  { id: 'INV-8023', name: 'Amara Okafor', amount: 85.00, method: 'Card', status: 'Paid' },
                  { id: 'INV-8024', name: 'MetLife Health', amount: 14200.00, method: 'Bank Transfer', status: 'Verified' },
                  { id: 'INV-8025', name: 'David Chen', amount: 3200.00, method: 'Insurance', status: 'Rejected' },
                ].map((inv, i) => (
                  <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                    <td className="p-3 font-mono font-bold text-blue-400">{inv.id}</td>
                    <td className="p-3 font-bold text-slate-200">{inv.name}</td>
                    <td className="p-3 font-black text-white">${inv.amount.toLocaleString()}</td>
                    <td className="p-3 text-slate-500">{inv.method}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                        inv.status === 'Paid' || inv.status === 'Verified' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : inv.status === 'Rejected'
                          ? 'bg-red-500/10 text-red-400 border-red-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">Financial Actions</h3>
            <div className="space-y-2">
              <button className="w-full p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-3 group text-left">
                <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-white">Reconcile Claims</h4>
                  <p className="text-[10px] text-slate-500">42 pending from MetLife & Cigna</p>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-3 group text-left">
                <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-white">Doctor Comissions</h4>
                  <p className="text-[10px] text-slate-500">Calculate OPD shares for Jul</p>
                </div>
              </button>
              <button className="w-full p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-3 group text-left">
                <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-white">Vendor Payments</h4>
                  <p className="text-[10px] text-slate-500">Pay Meditech Supplies Inc.</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
