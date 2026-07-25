import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  ChevronRight, 
  Monitor, 
  Cpu, 
  CheckCircle2, 
  Lock, 
  Layers, 
  Sparkles,
  Zap,
  HardDrive,
  FileCode,
  Activity,
  GraduationCap,
  Store,
  Utensils
} from 'lucide-react';
import { OSBootState, OSInstance } from '../../types/os';
import { db, doc, setDoc } from '../../lib/firebase';

interface SetupWizardProps {
  bootState: OSBootState;
  setBootState: (state: OSBootState) => void;
  onActiveInstanceChange?: (instance: OSInstance) => void;
}

type SetupStep = 'WELCOME' | 'EDITION' | 'LICENSE' | 'SECURITY' | 'INSTALLING' | 'FINISH';

interface Edition {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  features: string[];
  licensePrefix: string;
}

const EDITIONS: Edition[] = [
  {
    id: 'pack-healthcare',
    name: 'Healthcare Enterprise',
    description: 'HIPAA-ready kernel for medical institutions.',
    icon: Activity,
    color: 'emerald',
    features: ['EHR Core', 'Patient Triage', 'Clinical Data', 'Audit Logs'],
    licensePrefix: 'MED'
  },
  {
    id: 'pack-education',
    name: 'Education Academy',
    description: 'LMS-integrated workspace for schools.',
    icon: GraduationCap,
    color: 'blue',
    features: ['Student Info', 'Curriculum', 'Gradebooks', 'LMS Sync'],
    licensePrefix: 'EDU'
  },
  {
    id: 'pack-retail',
    name: 'Retail Powerhouse',
    description: 'E-commerce and POS optimized kernel.',
    icon: Store,
    color: 'orange',
    features: ['Inventory Mgmt', 'POS Terminal', 'CRM Tools', 'Analytics'],
    licensePrefix: 'RET'
  },
  {
    id: 'pack-restaurant',
    name: 'Restaurant Pro',
    description: 'Kitchen and Floor management system.',
    icon: Utensils,
    color: 'red',
    features: ['Table Map', 'KDS Display', 'Menu Mgmt', 'Staffing'],
    licensePrefix: 'FOOD'
  },
  {
    id: 'enterprise-ai',
    name: 'Standard Enterprise AI',
    description: 'Advanced AI-first OS for high-performance teams.',
    icon: Sparkles,
    color: 'indigo',
    features: ['Synex Copilot', 'Automation Engine', 'Deep Research', 'Unlimited Tables'],
    licensePrefix: 'AIX'
  }
];

export const SetupWizard: React.FC<SetupWizardProps> = ({ bootState, setBootState, onActiveInstanceChange }) => {
  const [step, setStep] = useState<SetupStep>('WELCOME');
  const [licenseKey, setLicenseKey] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedEdition, setSelectedEdition] = useState<Edition | null>(null);
  const [installProgress, setInstallProgress] = useState(0);
  const [installLog, setInstallLog] = useState<string>('Initializing SynexOS Kernel...');
  const [licenseError, setLicenseError] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    if (step === 'INSTALLING') {
      const logs = [
        'Preparing SynexOS system files...',
        'Allocating microkernel partitions...',
        'Copying core OS binaries...',
        'Expanding compressed architecture files...',
        'Installing industry specific drivers...',
        'Configuring Industry Pack API endpoints...',
        'Initializing Gemini Intelligence Engine...',
        'Finalizing enterprise security protocols...',
        'Setting up administrative user profiles...',
        'SynexOS successfully installed.'
      ];
      
      let logIndex = 0;
      const interval = setInterval(() => {
        setInstallProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('FINISH'), 1000);
            return 100;
          }
          
          const next = prev + Math.floor(Math.random() * 5 + 1);
          
          // Update logs based on progress
          const logStep = Math.floor((next / 100) * logs.length);
          if (logStep > logIndex && logs[logStep]) {
            logIndex = logStep;
            setInstallLog(logs[logStep]);
          }
          
          return next > 100 ? 100 : next;
        });
      }, 100);
      
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleValidateLicense = () => {
    // Validation: must start with the correct prefix for the edition
    if (licenseKey.startsWith(selectedEdition?.licensePrefix || '') && licenseKey.length > 12) {
      setStep('SECURITY');
      setLicenseError(false);
    } else {
      setLicenseError(true);
      setTimeout(() => setLicenseError(false), 2000);
    }
  };

  const handleSetSecurity = () => {
    if (password.length < 4) {
      setPasswordError('Password must be at least 4 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setStep('INSTALLING');
    setPasswordError('');
  };

  const speakWelcome = () => {
    const utterance = new SpeechSynthesisUtterance('Welcome SynexOS');
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  const handleFinish = async () => {
    if (!selectedEdition) return;

    const newInstance: OSInstance = {
      id: `os-${Date.now()}`,
      packId: selectedEdition.id,
      name: selectedEdition.name,
      licenseKey: licenseKey,
      installedAt: Date.now(),
      password: password
    };

    // 1. Trigger voice feedback
    speakWelcome();

    // 2. Set active instance and transition to desktop immediately
    if (onActiveInstanceChange) {
      onActiveInstanceChange(newInstance);
    }
    setBootState('DESKTOP');

    // 3. Background persistence
    try {
      localStorage.setItem('synexos_installed', 'true');
      localStorage.setItem('synexos_active_instance_id', newInstance.id);
      
      // Async firestore save (don't await to avoid UI lag)
      setDoc(doc(db, 'instances', newInstance.id), newInstance).catch(err => {
        console.error("Firestore save failed:", err);
      });
    } catch (error) {
      console.error("Error in handleFinish background tasks:", error);
    }
  };

  if (bootState !== 'SETUP' && bootState !== 'INSTALLING') return null;

  return (
    <div className="fixed inset-0 z-[10000] bg-slate-950 flex items-center justify-center p-6 sm:p-12 font-sans overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-4xl bg-slate-900/60 backdrop-blur-3xl border border-white/10 rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row h-full md:max-h-[700px]"
      >
        {/* Left Panel: Branding & Status */}
        <div className="w-full md:w-64 bg-slate-950/40 p-4 md:p-8 flex flex-row md:flex-col justify-between items-center md:items-start border-b md:border-b-0 md:border-r border-white/5">
          <div className="space-y-4 md:space-y-8 flex flex-row md:flex-col items-center md:items-start w-full gap-4 md:gap-8 overflow-hidden">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 shrink-0">
                <Cpu className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base md:text-xl font-black tracking-tighter text-white leading-none">Synex<span className="text-blue-500">OS</span></h1>
                <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-slate-500 font-bold">Setup</p>
              </div>
            </div>

            <div className="flex flex-row md:flex-col gap-3 md:gap-5 overflow-x-auto md:overflow-x-visible no-scrollbar w-full">
              {[
                { id: 'WELCOME', label: 'Welcome', icon: Monitor },
                { id: 'EDITION', label: 'Pack', icon: Layers },
                { id: 'LICENSE', label: 'Key', icon: Lock },
                { id: 'SECURITY', label: 'Secure', icon: ShieldCheck },
                { id: 'INSTALLING', label: 'Install', icon: Zap },
                { id: 'FINISH', label: 'Done', icon: CheckCircle2 },
              ].map((s, idx) => {
                const isActive = step === s.id;
                const isCompleted = ['WELCOME', 'EDITION', 'LICENSE', 'SECURITY', 'INSTALLING', 'FINISH'].indexOf(step) > idx;
                return (
                  <div key={s.id} className="flex items-center gap-2 md:gap-4 group shrink-0">
                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center transition-all ${
                      isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 
                      isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-600'
                    }`}>
                      <s.icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold transition-all hidden md:block ${
                      isActive ? 'text-white' : isCompleted ? 'text-emerald-400' : 'text-slate-500'
                    }`}>{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden md:block text-[10px] text-slate-600 font-medium">
            © 2026 Synex Intelligence Corp.<br />v10.4.2
          </div>
        </div>

        {/* Right Panel: Interactive Content */}
        <div className="flex-1 p-6 md:p-12 overflow-y-auto custom-scrollbar flex flex-col min-h-0">
          <AnimatePresence mode="wait">
            {step === 'WELCOME' && (
              <motion.div 
                key="welcome"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 my-auto"
              >
                <div className="space-y-3">
                  <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">Welcome to the future of <span className="text-blue-500">Business Computing.</span></h2>
                  <p className="text-slate-400 text-base md:text-lg">SynexOS is more than an operating system. It's a modular, AI-first ecosystem designed for the modern enterprise.</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-800/40 border border-white/5 space-y-2">
                    <Zap className="w-6 h-6 text-yellow-400" />
                    <h3 className="font-bold text-white text-sm">Instant Deployment</h3>
                    <p className="text-xs text-slate-500">Deploy industry-specific stacks in seconds with our microkernel architecture.</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-800/40 border border-white/5 space-y-2">
                    <Sparkles className="w-6 h-6 text-blue-400" />
                    <h3 className="font-bold text-white text-sm">Gemini AI Integrated</h3>
                    <p className="text-xs text-slate-500">Native intelligence woven into every window, terminal, and database query.</p>
                  </div>
                </div>

                <button 
                  onClick={() => setStep('EDITION')}
                  className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-xl shadow-blue-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                  Start First-Time Installation
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}

            {step === 'EDITION' && (
              <motion.div 
                key="edition"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-white">Select Industry Pack</h2>
                  <p className="text-slate-400 text-sm">Choose the vertical environment optimized for your business.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EDITIONS.map((ed) => {
                    const isSelected = selectedEdition?.id === ed.id;
                    const Icon = ed.icon;
                    return (
                      <button 
                        key={ed.id}
                        onClick={() => setSelectedEdition(ed)}
                        className={`p-4 rounded-2xl border text-left transition-all group ${
                          isSelected 
                            ? 'bg-blue-600/10 border-blue-500 shadow-lg shadow-blue-500/10' 
                            : 'bg-slate-800/40 border-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center transition-all ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 group-hover:text-white'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className={`font-bold text-sm mb-1 ${isSelected ? 'text-white' : 'text-slate-200'}`}>{ed.name}</h3>
                        <p className="text-[10px] text-slate-500 mb-3 line-clamp-1">{ed.description}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {ed.features.slice(0, 2).map(f => (
                            <span key={f} className="text-[8px] font-bold px-1.5 py-0.5 rounded-md bg-slate-900/50 text-slate-400 uppercase tracking-tighter">
                              {f}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => setStep('WELCOME')}
                    className="flex-1 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all text-sm"
                  >
                    Back
                  </button>
                  <button 
                    disabled={!selectedEdition}
                    onClick={() => setStep('LICENSE')}
                    className={`flex-[2] py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-[0.98] text-sm ${
                      selectedEdition 
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25' 
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Select {selectedEdition?.name || 'Pack'}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'LICENSE' && (
              <motion.div 
                key="license"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 my-auto"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3" /> Activation Required
                  </div>
                  <h2 className="text-3xl font-extrabold text-white leading-tight">Activate {selectedEdition?.name}</h2>
                  <p className="text-slate-400">Please enter your license key. Keys for this pack usually start with <span className="text-blue-400 font-mono">{selectedEdition?.licensePrefix}-</span></p>
                </div>

                <div className="space-y-4">
                  <div className="relative group">
                    <input 
                      type="text"
                      value={licenseKey}
                      onChange={(e) => setLicenseKey(e.target.value.toUpperCase())}
                      placeholder={`${selectedEdition?.licensePrefix}-XXXX-XXXX-XXXX`}
                      className={`w-full bg-slate-950/50 border ${licenseError ? 'border-red-500 ring-2 ring-red-500/20' : 'border-white/10 group-focus-within:border-blue-500'} rounded-2xl p-5 text-xl font-mono text-center tracking-[0.2em] text-white placeholder-slate-700 transition-all focus:outline-none`}
                    />
                    {licenseError && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-[10px] font-bold mt-2 text-center">
                        INVALID PRODUCT KEY FOR {selectedEdition?.name.toUpperCase()}.
                      </motion.p>
                    )}
                  </div>
                  
                  <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex gap-3 items-start">
                    <Lock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Your license key determines which Industry Packs and AI capabilities will be unlocked during installation. You can change your license later in System Settings.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setStep('WELCOME')}
                    className="flex-1 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleValidateLicense}
                    className="flex-[2] py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-xl shadow-blue-500/25 transition-all active:scale-[0.98]"
                  >
                    Verify Activation
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'SECURITY' && (
              <motion.div 
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 my-auto"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                    <Lock className="w-3 h-3" /> System Security
                  </div>
                  <h2 className="text-3xl font-extrabold text-white leading-tight">Secure your environment</h2>
                  <p className="text-slate-400 text-sm">Create a master password for SynexOS. You will need this to unlock your system every time it boots or wakes up.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Master Password</label>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-950/50 border border-white/10 focus:border-blue-500 rounded-2xl p-4 text-white placeholder-slate-800 transition-all focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Confirm Password</label>
                    <input 
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-950/50 border border-white/10 focus:border-blue-500 rounded-2xl p-4 text-white placeholder-slate-800 transition-all focus:outline-none"
                    />
                  </div>
                  {passwordError && (
                    <p className="text-red-400 text-[10px] font-bold px-1">{passwordError}</p>
                  )}
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setStep('LICENSE')}
                    className="flex-1 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleSetSecurity}
                    className="flex-[2] py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-xl shadow-blue-500/25 transition-all active:scale-[0.98]"
                  >
                    Set Password & Install
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'INSTALLING' && (
              <motion.div 
                key="installing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-10 my-auto text-center"
              >
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <motion.div 
                    className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-blue-500 border-b-transparent border-l-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-black text-white">{installProgress}%</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl font-black text-white">Getting things ready...</h2>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto">SynexOS is configuring your workspace and industry modules. This will only take a moment.</p>
                </div>

                <div className="max-w-md mx-auto p-4 rounded-xl bg-slate-950/80 border border-white/5 font-mono text-[10px] text-blue-400/80 text-left h-24 overflow-hidden relative">
                   <div className="absolute bottom-4 left-4 right-4 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        <span>{installLog}</span>
                      </div>
                      <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-blue-600" 
                          animate={{ width: `${installProgress}%` }}
                        />
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {step === 'FINISH' && (
              <motion.div 
                key="finish"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8 my-auto text-center"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-3">
                  <h2 className="text-4xl font-extrabold text-white">Installation Complete</h2>
                  <p className="text-slate-400">SynexOS is now fully installed and optimized for your organization.</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-800/40 border border-white/5 flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-blue-400">
                    {selectedEdition && <selectedEdition.icon className="w-6 h-6" />}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Edition</p>
                    <h3 className="text-lg font-bold text-white">{selectedEdition?.name}</h3>
                  </div>
                </div>

                <button 
                  onClick={handleFinish}
                  className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-xl shadow-blue-500/25 transition-all active:scale-[0.98]"
                >
                  Start Using SynexOS
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
