'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSimulation } from '@/context/SimulationContext';

const severityColor = {
  info: { bg: 'bg-blue-500/20', border: 'border-blue-500/40', text: 'text-blue-400', dot: 'bg-blue-500' },
  warning: { bg: 'bg-yellow-500/20', border: 'border-yellow-500/40', text: 'text-yellow-400', dot: 'bg-yellow-500' },
  critical: { bg: 'bg-red-500/20', border: 'border-red-500/40', text: 'text-red-400', dot: 'bg-red-500' },
};

export function FaultLogPanel() {
  const { state } = useSimulation();
  const { faultLogs } = state;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Fault Logs</h3>
        <span className="text-xs text-slate-500 font-mono">{faultLogs.length} events</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scroll">
        <AnimatePresence mode="popLayout">
          {faultLogs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-24 text-slate-600"
            >
              <span className="text-2xl mb-1">✅</span>
              <span className="text-xs">No faults detected</span>
            </motion.div>
          ) : (
            faultLogs.map((log) => {
              const colors = severityColor[log.severity];
              return (
                <motion.div
                  key={log.id}
                  layout
                  initial={{ opacity: 0, x: -20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-lg p-2.5 border ${colors.bg} ${colors.border}`}
                >
                  <div className="flex items-start gap-2">
                    <span className={`w-2 h-2 rounded-full ${colors.dot} mt-1 flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className={`text-xs font-semibold ${colors.text}`}>{log.type}</span>
                        <span className="text-[10px] text-slate-600 font-mono flex-shrink-0">
                          {log.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-tight">{log.message}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
