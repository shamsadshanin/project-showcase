import React, { useState } from 'react';
import { 
  Activity, 
  Users, 
  Stethoscope, 
  UserCircle, 
  ClipboardList, 
  Receipt, 
  Microscope, 
  Share2, 
  Building2,
  ShieldAlert,
  Menu,
  ChevronRight,
  Bell,
  Search,
  Plus,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { IndustryPack } from '../../../types/os';
import { AdminDashboard } from './AdminDashboard';
import { DoctorPortal } from './DoctorPortal';
import { PatientPortal } from './PatientPortal';
import { NurseStation } from './NurseStation';
import { AccountantPortal } from './AccountantPortal';
import { DiagnosticCenter } from './DiagnosticCenter';
import { MarketingPortal } from './MarketingPortal';
import { RuralHealthPortal } from './RuralHealthPortal';
import { HealthcareLogin } from './HealthcareLogin';

export type HealthcareRole = 
  | 'Admin' 
  | 'Doctor' 
  | 'Patient' 
  | 'Nurse' 
  | 'Accountant' 
  | 'Pathologist' 
  | 'Radiologist' 
  | 'Marketing' 
  | 'PolliDoctor';

interface HealthcareAppProps {
  pack: IndustryPack;
}

interface UserSession {
  username: string;
  role: HealthcareRole;
}

export const HealthcareApp: React.FC<HealthcareAppProps> = ({ pack }) => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [activeRole, setActiveRole] = useState<HealthcareRole>('Admin');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // If not logged in, show login screen
  if (!session) {
    return <HealthcareLogin onLogin={(user) => {
      setSession(user);
      setActiveRole(user.role);
    }} />;
  }

  const roles: { id: HealthcareRole; label: string; icon: any; color: string }[] = [
    { id: 'Admin', label: 'Hospital Admin', icon: ShieldAlert, color: 'text-red-400' },
    { id: 'Doctor', label: 'Doctor Portal', icon: Stethoscope, color: 'text-blue-400' },
    { id: 'Patient', label: 'Patient Portal', icon: UserCircle, color: 'text-emerald-400' },
    { id: 'Nurse', label: 'Nurse Station', icon: ClipboardList, color: 'text-purple-400' },
    { id: 'Accountant', label: 'Accounting', icon: Receipt, color: 'text-amber-400' },
    { id: 'Pathologist', label: 'Pathology Lab', icon: Microscope, color: 'text-pink-400' },
    { id: 'Radiologist', label: 'Radiology', icon: Activity, color: 'text-indigo-400' },
    { id: 'Marketing', label: 'Marketing/PR', icon: Share2, color: 'text-orange-400' },
    { id: 'PolliDoctor', label: 'Rural Health', icon: Building2, color: 'text-cyan-400' },
  ];

  // Filter roles based on user role (Simulating RBAC)
  const accessibleRoles = session.role === 'Admin' 
    ? roles 
    : roles.filter(r => r.id === session.role);

  const renderContent = () => {
    switch (activeRole) {
      case 'Admin': return <AdminDashboard />;
      case 'Doctor': return <DoctorPortal />;
      case 'Patient': return <PatientPortal />;
      case 'Nurse': return <NurseStation />;
      case 'Accountant': return <AccountantPortal />;
      case 'Pathologist':
      case 'Radiologist': return <DiagnosticCenter role={activeRole} />;
      case 'Marketing': return <MarketingPortal />;
      case 'PolliDoctor': return <RuralHealthPortal />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <div className="flex h-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Sidebar */}
      <div 
        className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } shrink-0 bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/10">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-sm tracking-tight">SynexHealth</span>
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-slate-800 rounded-md transition-colors"
          >
            <Menu className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <div className="px-3 mb-2">
            {sidebarOpen && (
              <div className="flex items-center justify-between px-2 mb-2">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Available Portals</p>
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
              </div>
            )}
            <div className="space-y-1">
              {accessibleRoles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg transition-all ${
                    activeRole === role.id 
                      ? 'bg-blue-600/10 text-blue-400 shadow-inner' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <role.icon className={`w-5 h-5 shrink-0 ${activeRole === role.id ? 'text-blue-400' : 'text-slate-500'}`} />
                  {sidebarOpen && <span className="text-xs font-medium truncate">{role.label}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-400 shadow-inner">
              {session.username.substring(0, 2).toUpperCase()}
            </div>
            {sidebarOpen && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white truncate">{session.username}</p>
                <p className="text-[10px] text-slate-500 truncate">{session.role} Role</p>
              </div>
            )}
            {sidebarOpen && (
              <button 
                onClick={() => setSession(null)}
                className="p-1.5 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-md transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold text-white">{roles.find(r => r.id === activeRole)?.label}</h2>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search medical records..." 
                className="bg-transparent border-none focus:outline-none text-[11px] text-slate-300 placeholder-slate-500 w-48"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-900" />
            </button>
            <div className="h-6 w-[1px] bg-slate-800 mx-1" />
            <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-blue-500/20">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Emergency Intake</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-slate-950/50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

