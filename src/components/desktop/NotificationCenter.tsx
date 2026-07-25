import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCircle2, AlertCircle, Info, XCircle, Trash2 } from 'lucide-react';
import { OSNotification } from '../../types/os';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: OSNotification[];
  onClearAll: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        className="fixed top-0 right-0 bottom-12 w-full sm:w-96 bg-slate-900/95 sm:bg-slate-900/90 backdrop-blur-3xl border-l border-white/15 z-[8500] p-6 text-white shadow-2xl flex flex-col select-none"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider">Notifications</h3>
            {notifications.length > 0 && (
              <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-mono font-bold">
                {notifications.length}
              </span>
            )}
          </div>

          {notifications.length > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-400 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
              No new system notifications.
            </div>
          ) : (
            notifications.map((notif) => {
              let IconComp = Info;
              let iconColor = 'text-blue-400';
              let borderColor = 'border-slate-800';

              if (notif.type === 'success') {
                IconComp = CheckCircle2;
                iconColor = 'text-emerald-400';
                borderColor = 'border-emerald-500/30';
              } else if (notif.type === 'warning') {
                IconComp = AlertCircle;
                iconColor = 'text-amber-400';
                borderColor = 'border-amber-500/30';
              } else if (notif.type === 'error') {
                IconComp = XCircle;
                iconColor = 'text-red-400';
                borderColor = 'border-red-500/30';
              }

              return (
                <div
                  key={notif.id}
                  className={`p-3.5 rounded-2xl bg-slate-800/60 border ${borderColor} text-left space-y-1 transition-all`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex items-center gap-1.5 text-xs font-bold ${iconColor}`}>
                      <IconComp className="w-3.5 h-3.5" />
                      {notif.title}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{notif.message}</p>
                </div>
              );
            })
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
