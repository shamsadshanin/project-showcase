import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  X, 
  FileArchive, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight,
  Zap,
  Info,
  Package,
  Loader2
} from 'lucide-react';

interface PackSetupWizardProps {
  onClose: () => void;
  onInstallComplete: (packName: string) => void;
}

type Step = 'UPLOAD' | 'VALIDATE' | 'LICENSE' | 'INSTALL' | 'SUCCESS';

export const PackSetupWizard: React.FC<PackSetupWizardProps> = ({ onClose, onInstallComplete }) => {
  const [step, setStep] = useState<Step>('UPLOAD');
  const [file, setFile] = useState<File | null>(null);
  const [licenseKey, setLicenseKey] = useState('');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.name.endsWith('.zip')) {
        setFile(selectedFile);
        setError(null);
      } else {
        setError('Please upload a valid Synex Pack (.zip) file.');
      }
    }
  };

  const startValidation = () => {
    if (!file) return;
    setStep('VALIDATE');
    setTimeout(() => {
      setStep('LICENSE');
    }, 2000);
  };

  useEffect(() => {
    if (step === 'INSTALL') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('SUCCESS'), 800);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-[11000] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-[24px] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Package className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-white tracking-tight">Pack Setup Wizard</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex-1">
          <AnimatePresence mode="wait">
            {step === 'UPLOAD' && (
              <motion.div 
                key="upload"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold text-white">Upload Industry Pack</h3>
                  <p className="text-xs text-slate-400">Select a .zip file containing the industry pack architecture.</p>
                </div>

                <div 
                  className={`border-2 border-dashed rounded-[20px] p-8 text-center transition-all ${
                    file ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5'
                  }`}
                >
                  <input 
                    type="file" 
                    id="pack-upload" 
                    className="hidden" 
                    accept=".zip"
                    onChange={handleFileChange}
                  />
                  <label htmlFor="pack-upload" className="cursor-pointer flex flex-col items-center gap-3">
                    {file ? (
                      <FileArchive className="w-12 h-12 text-emerald-400" />
                    ) : (
                      <Upload className="w-12 h-12 text-slate-500" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-white">{file ? file.name : 'Click to select or drag & drop'}</p>
                      <p className="text-[10px] text-slate-500 mt-1">Maximum size: 50MB (Synex Pack Format)</p>
                    </div>
                  </label>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-[11px] text-red-400">
                    <Info className="w-4 h-4" /> {error}
                  </div>
                )}

                <button 
                  disabled={!file}
                  onClick={startValidation}
                  className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    file ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Continue to Validation
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 'VALIDATE' && (
              <motion.div 
                key="validate"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="relative w-16 h-16 mx-auto">
                   <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">Validating Pack Integrity</h3>
                  <p className="text-xs text-slate-400">Verifying microkernel signatures and manifest...</p>
                </div>
                <div className="max-w-[200px] mx-auto space-y-2">
                   <div className="flex items-center justify-between text-[10px] text-slate-500">
                      <span>Analyzing bin/</span>
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                   </div>
                   <div className="flex items-center justify-between text-[10px] text-slate-500">
                      <span>Manifest verification</span>
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                   </div>
                </div>
              </motion.div>
            )}

            {step === 'LICENSE' && (
              <motion.div 
                key="license"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <ShieldCheck className="w-10 h-10 text-blue-400 mx-auto" />
                  <h3 className="text-xl font-bold text-white">Pack Activation</h3>
                  <p className="text-xs text-slate-400">Enter the license key for this industry pack.</p>
                </div>

                <div className="space-y-4">
                  <input 
                    type="text"
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value.toUpperCase())}
                    placeholder="PACK-XXXX-XXXX-XXXX"
                    className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-sm font-mono text-center tracking-widest text-white focus:border-blue-500 focus:outline-none transition-all"
                  />
                  <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/10 text-[10px] text-slate-500 text-center">
                    Pack License keys are unique to each industry vertical.
                  </div>
                </div>

                <div className="flex gap-3">
                   <button 
                    onClick={() => setStep('UPLOAD')}
                    className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold text-sm"
                  >
                    Back
                  </button>
                  <button 
                    disabled={licenseKey.length < 10}
                    onClick={() => setStep('INSTALL')}
                    className={`flex-[2] py-3 rounded-xl font-bold transition-all text-sm ${
                      licenseKey.length >= 10 ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Install Pack
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'INSTALL' && (
              <motion.div 
                key="install"
                className="py-12 text-center space-y-8"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">Deploying Industry Pack</h3>
                  <p className="text-xs text-slate-400">Integrating tables and workflows into SynexOS...</p>
                </div>

                <div className="space-y-3">
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-500" /> SYNCING...</span>
                    <span>{progress}%</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'SUCCESS' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                   <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Installation Successful</h3>
                  <p className="text-xs text-slate-400">The industry pack has been integrated into your system.</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/40 border border-white/5 flex items-center gap-4 text-left">
                   <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-blue-400">
                      <Package className="w-6 h-6" />
                   </div>
                   <div>
                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Installed Pack</p>
                      <h4 className="text-sm font-bold text-white">{file?.name.replace('.zip', '') || 'Custom Pack'}</h4>
                   </div>
                </div>

                <button 
                  onClick={() => onInstallComplete(file?.name.replace('.zip', '') || 'Custom Pack')}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-500/20 transition-all"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
