import React from 'react';
import { 
  Microscope, 
  Activity, 
  Search, 
  Plus, 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  FlaskConical,
  Images,
  Download
} from 'lucide-react';

interface DiagnosticCenterProps {
  role: 'Pathologist' | 'Radiologist';
}

export const DiagnosticCenter: React.FC<DiagnosticCenterProps> = ({ role }) => {
  const isPathology = role === 'Pathologist';

  const orders = [
    { id: 'ORD-L901', patient: 'Eleanor Vance', test: isPathology ? 'Lipid Profile' : 'Chest X-Ray', priority: 'STAT', status: 'In Process' },
    { id: 'ORD-L902', patient: 'Marcus Sterling', test: isPathology ? 'CBC & ESR' : 'Brain MRI', priority: 'Routine', status: 'Pending Intake' },
    { id: 'ORD-L903', patient: 'Amara Okafor', test: isPathology ? 'Blood Sugar (PP)' : 'Abdominal Ultrasound', priority: 'Routine', status: 'Awaiting Verification' },
    { id: 'ORD-L904', patient: 'David Chen', test: isPathology ? 'Liver Function Test' : 'CT Scan Thorax', priority: 'STAT', status: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
            {isPathology ? (
              <FlaskConical className="w-6 h-6 text-pink-400" />
            ) : (
              <Images className="w-6 h-6 text-indigo-400" />
            )}
            {isPathology ? 'Pathology Laboratory' : 'Radiology & Imaging'}
          </h1>
          <p className="text-xs text-slate-500">Diagnostic Command & LIMS Reporting Engine</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Analyzer Sync
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Test Orders Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Worklist</h3>
            <span className="text-[10px] bg-pink-600/20 text-pink-400 px-2 py-0.5 rounded-full font-bold">4 Active</span>
          </div>
          <div className="space-y-2">
            {orders.map((ord, i) => (
              <div key={i} className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-pink-500/30 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-mono font-bold text-slate-500">{ord.id}</span>
                  <span className={`text-[9px] font-bold ${
                    ord.priority === 'STAT' ? 'text-red-400 animate-pulse' : 'text-slate-500'
                  }`}>
                    {ord.priority}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">{ord.patient}</h4>
                <p className="text-[10px] text-slate-500 font-medium">{ord.test}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    ord.status === 'Completed' ? 'bg-emerald-500' : ord.status === 'In Process' ? 'bg-blue-500' : 'bg-slate-700'
                  }`} />
                  <span className="text-[9px] font-bold text-slate-400">{ord.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report Entry / Viewer */}
        <div className="lg:col-span-3 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-black text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-pink-400" />
                  Result Entry: {orders[0].test}
                </h2>
                <p className="text-xs text-slate-500">Patient: Eleanor Vance | ID: PAT-8091 | Dr. Sarah Jenkins</p>
              </div>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all">
                Previous Reports
              </button>
            </div>

            {isPathology ? (
              /* Pathology Parameters Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {[
                  { param: 'Total Cholesterol', result: '240', unit: 'mg/dL', ref: '120-200', flag: 'High' },
                  { param: 'Triglycerides', result: '180', unit: 'mg/dL', ref: '<150', flag: 'High' },
                  { param: 'HDL Cholesterol', result: '35', unit: 'mg/dL', ref: '40-60', flag: 'Low' },
                  { param: 'LDL Cholesterol', result: '169', unit: 'mg/dL', ref: '<100', flag: 'High' },
                ].map((p, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800/50">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold text-slate-300">{p.param}</p>
                      <p className="text-[9px] text-slate-500">Ref: {p.ref} {p.unit}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <input 
                        type="text" 
                        defaultValue={p.result}
                        className="w-16 p-1 bg-slate-950 border border-slate-800 rounded text-xs text-white text-center focus:outline-none focus:ring-1 focus:ring-pink-500"
                      />
                      <span className={`text-[9px] font-black uppercase w-8 ${
                        p.flag === 'High' ? 'text-red-400' : 'text-blue-400'
                      }`}>
                        {p.flag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Radiology Image Viewer Mockup */
              <div className="space-y-4">
                <div className="aspect-video rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center gap-3 group relative overflow-hidden">
                  <Images className="w-12 h-12 text-slate-800 group-hover:text-indigo-500/20 transition-all duration-700 scale-150" />
                  <p className="text-xs font-bold text-slate-600">DICOM Viewer: Chest_PA_Xray.dcm</p>
                  <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black shadow-2xl">
                      Open in Radiant DICOM Engine
                    </button>
                  </div>
                </div>
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Radiologist Findings</h4>
                  <textarea 
                    className="w-full h-24 p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none placeholder-slate-800"
                    placeholder="Describe findings: lung fields, cardiac silhouette, costophrenic angles..."
                  />
                </div>
              </div>
            )}

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Clinical Impression</h4>
              <textarea 
                className="w-full h-20 p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-pink-500 resize-none"
                placeholder="Final summary/conclusion..."
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-slate-500 font-medium">Analyzer: Roche Cobas 6000 v4.2 Connected</span>
              </div>
              <div className="flex gap-2">
                <button className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-black transition-all">
                  Draft Report
                </button>
                <button className="px-5 py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-black transition-all">
                  Verify & Sign Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
