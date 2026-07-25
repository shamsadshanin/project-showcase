import React, { useState } from 'react';
import { ShieldCheck, Lock, User, Activity, AlertCircle, ChevronRight } from 'lucide-react';
import { HealthcareRole } from './HealthcareApp';

interface HealthcareLoginProps {
  onLogin: (user: { username: string; role: HealthcareRole }) => void;
}

export const HealthcareLogin: React.FC<HealthcareLoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Mock auth delay
    setTimeout(() => {
      if (username === 'synexos' && password === 'synexos') {
        onLogin({ username: 'Super Admin', role: 'Admin' });
      } else if (username.toLowerCase().includes('doc') && password === '1234') {
        onLogin({ username: 'Dr. Demo User', role: 'Doctor' });
      } else if (username.toLowerCase().includes('patient') && password === '1234') {
        onLogin({ username: 'Patient User', role: 'Patient' });
      } else {
        setError('Invalid credentials. Access Denied by SynexOS Security.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="flex items-center justify-center min-h-full bg-slate-950 p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 shadow-lg shadow-blue-500/20 border border-blue-400/30">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">SynexOS Health Gateway</h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Secure Professional Access</p>
        </div>

        {/* Login Card */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600" />
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Staff Username</label>
                <div className="relative group/input">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within/input:text-blue-400 transition-colors" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    placeholder="Enter your system ID"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Access Token / Password</label>
                <div className="relative group/input">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within/input:text-blue-400 transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 animate-shake">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-[10px] font-bold text-red-400 leading-tight">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                  Authorize Access
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Hints */}
        <div className="text-center space-y-4">
          <p className="text-[10px] text-slate-600 font-medium">
            Protected by SynexOS Neural Firewall v10.4
          </p>
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all cursor-help opacity-40 hover:opacity-100">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all cursor-help opacity-40 hover:opacity-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">RBAC Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
