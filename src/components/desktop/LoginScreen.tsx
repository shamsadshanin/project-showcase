import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight, Shield, Building, User, KeyRound, Power, RotateCcw, Moon } from 'lucide-react';
import { UserProfile, OSBootState, OSInstance } from '../../types/os';

interface LoginScreenProps {
  user: UserProfile;
  bootState: OSBootState;
  onLoginSuccess: () => void;
  setBootState: (state: OSBootState) => void;
  activeInstance?: OSInstance | null;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ user, bootState, onLoginSuccess, setBootState, activeInstance }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setDateStr(now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (bootState !== 'LOGIN' && bootState !== 'LOCKED') return null;

  const speakWelcome = () => {
    const utterance = new SpeechSynthesisUtterance('Welcome SynexOS');
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // If instance has a password, check it
    if (activeInstance?.password) {
      if (pin === activeInstance.password) {
        handleSuccess();
      } else {
        setError('Incorrect master password.');
        setPin('');
      }
    } else {
      handleSuccess();
    }
  };

  const handleSuccess = () => {
    setIsLoggingIn(true);
    speakWelcome();
    setError('');
    setTimeout(() => {
      onLoginSuccess();
      setIsLoggingIn(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[9900] bg-cover bg-center select-none flex flex-col justify-between p-8 font-sans overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.75), rgba(2, 6, 23, 0.95)), url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80")',
      }}
    >
      {/* Top Header Clock */}
      <div className="w-full flex justify-between items-start text-white">
        <div>
          <h1 className="text-6xl font-light tracking-tight font-sans drop-shadow-md">{timeStr}</h1>
          <p className="text-lg font-medium text-slate-300 mt-1">{dateStr}</p>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>{activeInstance?.name || user.organization}</span>
        </div>
      </div>

      {/* Center User Card */}
      <div className="w-full max-w-sm mx-auto">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-slate-900/80 backdrop-blur-2xl p-8 rounded-3xl border border-white/15 shadow-2xl text-center space-y-6">
          {isLoggingIn ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-10 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mx-auto text-blue-400">
                <Lock className="w-8 h-8 animate-pulse" />
              </div>
              <h2 className="text-2xl font-black text-white">Welcome SynexOS</h2>
              <p className="text-xs text-slate-400">Initializing your enterprise workspace...</p>
            </motion.div>
          ) : (
            <>
              <div className="relative w-24 h-24 mx-auto">
                <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full object-cover border-2 border-blue-400/50 shadow-xl" />
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center border-2 border-slate-900 text-xs">
                  <Shield className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">{user.name}</h2>
                <p className="text-xs text-blue-400 font-medium mt-0.5">{user.role} • {user.department}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <input
                    type="password"
                    placeholder={activeInstance?.password ? "Enter master password..." : "Press Enter to unlock..."}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    autoFocus
                    className={`w-full px-4 py-3 rounded-xl bg-slate-800/80 border ${error ? 'border-red-500' : 'border-slate-700/80'} text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/80 transition-all text-center`}
                  />
                  <button type="submit" className="absolute right-2 top-2 p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all active:scale-90">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error ? (
                  <p className="text-red-400 text-[11px] font-bold">{error}</p>
                ) : (
                  <p className="text-[11px] text-slate-400">Master access required to initialize session</p>
                )}
              </form>
            </>
          )}
        </motion.div>
      </div>

      {/* Bottom Power Controls */}
      <div className="w-full flex justify-between items-center text-slate-400 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>SynexOS Enterprise Kernel 10.4 Online</span>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
          <button onClick={() => setBootState('SLEEP')} title="Sleep" className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-all">
            <Moon className="w-4 h-4" />
          </button>
          <button onClick={() => setBootState('BOOTING')} title="Restart" className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-all">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={() => setBootState('SHUTDOWN')} title="Shut Down" className="p-1.5 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
            <Power className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
