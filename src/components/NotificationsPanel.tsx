import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';
import { type AlertItem, initialAlertsList } from '../data/mockData';

const initialAlerts = initialAlertsList;

export const NotificationsPanel: React.FC = () => {
  const [alerts, setAlerts] = React.useState<AlertItem[]>(initialAlerts);

  const handleClearAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <div className="glass-card rounded-2xl border border-white/5 bg-slate-900/10 p-5 h-full flex flex-col justify-between select-none">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-neon-cyan animate-pulse" />
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono">Live feeds</h3>
          </div>
          {alerts.length > 0 && (
            <button
              onClick={() => setAlerts([])}
              className="text-[9px] font-mono text-gray-500 hover:text-white uppercase transition-colors cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Alerts Scroll Queue */}
        <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {alerts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-10 font-mono text-xs text-gray-600"
              >
                No active notifications
              </motion.div>
            ) : (
              alerts.map((alert) => {
                const Icon = alert.icon;
                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between gap-1.5 relative overflow-hidden group hover:border-white/10 transition-colors ${alert.color}`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-1.5">
                        {/* Pulsing indicator light */}
                        <span className={`w-1.5 h-1.5 rounded-full ${alert.glow} animate-ping`} style={{ animationDuration: '2s' }} />
                        <span className="w-1.5 h-1.5 rounded-full absolute" />
                        <h4 className="text-[11px] font-mono font-bold uppercase tracking-wide text-white flex items-center gap-1">
                          <Icon className="w-3.5 h-3.5 opacity-80" />
                          {alert.title}
                        </h4>
                      </div>
                      <span className="text-[9px] font-mono text-gray-500">{alert.time}</span>
                    </div>

                    {/* Message Body */}
                    <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                      {alert.message}
                    </p>

                    {/* Clear overlay button */}
                    <button
                      onClick={() => handleClearAlert(alert.id)}
                      className="absolute right-2 top-2 text-[9px] font-mono text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer px-1 bg-black/40 rounded border border-white/5"
                    >
                      Dismiss
                    </button>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Terminal Node Signature */}
      <div className="text-[8px] font-mono text-gray-600 border-t border-white/5 pt-4 mt-4">
        NODE_LOG: AGY_DAEMON_CONNECT // LIVE
      </div>
    </div>
  );
};
