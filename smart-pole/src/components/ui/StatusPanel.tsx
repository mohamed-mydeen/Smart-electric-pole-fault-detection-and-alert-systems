'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSimulation } from '@/context/SimulationContext';

export function StatusPanel() {
  const { state } = useSimulation();
  const { powerActive, greenLED, redLED, buzzerActive, relayOn, lcdMessage, ebStatus, alertSent } = state;

  const ebColors = {
    connected: { text: 'text-emerald-400', bg: 'bg-emerald-500', label: 'CONNECTED' },
    alert: { text: 'text-red-400', bg: 'bg-red-500', label: 'ALERT SENT' },
    offline: { text: 'text-slate-400', bg: 'bg-slate-500', label: 'OFFLINE' },
  };
  const eb = ebColors[ebStatus];

  return (
    <div className="space-y-3">
      {/* LCD Display */}
      <div className="rounded-xl p-3 bg-black border border-green-900/60 font-mono">
        <div className="text-[10px] text-green-800 mb-1 uppercase tracking-widest">LCD Display</div>
        <motion.div
          key={lcdMessage}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-sm font-bold tracking-wider ${
            lcdMessage === 'SYSTEM NORMAL' ? 'text-green-400' : 'text-red-400'
          }`}
          style={{ textShadow: lcdMessage === 'SYSTEM NORMAL' ? '0 0 8px #00ff44' : '0 0 8px #ff2200' }}
        >
          {'> '}{lcdMessage}
        </motion.div>
      </div>

      {/* System Components Grid */}
      <div className="grid grid-cols-2 gap-2">
        <StatusIndicator
          label="Power Supply"
          active={powerActive}
          activeColor="text-cyan-400"
          icon="🔌"
          activeText="ACTIVE"
          inactiveText="CUT OFF"
        />
        <StatusIndicator
          label="Relay Module"
          active={relayOn}
          activeColor="text-blue-400"
          icon="🔄"
          activeText="CLOSED"
          inactiveText="OPEN"
        />
        <StatusIndicator
          label="Green LED"
          active={greenLED && powerActive}
          activeColor="text-emerald-400"
          icon="🟢"
          activeText="ON"
          inactiveText="OFF"
        />
        <StatusIndicator
          label="Red LED"
          active={redLED}
          activeColor="text-red-400"
          icon="🔴"
          activeText="BLINKING"
          inactiveText="OFF"
          blink={redLED}
        />
        <StatusIndicator
          label="Buzzer"
          active={buzzerActive}
          activeColor="text-amber-400"
          icon="🔔"
          activeText="ALARM"
          inactiveText="SILENT"
          blink={buzzerActive}
        />
        <StatusIndicator
          label="Alert Sent"
          active={alertSent}
          activeColor="text-purple-400"
          icon="📡"
          activeText="SENT"
          inactiveText="STANDBY"
        />
      </div>

      {/* EB Office Status */}
      <div className={`rounded-xl p-3 border ${
        ebStatus === 'alert' ? 'border-red-500/50 bg-red-950/30' :
        ebStatus === 'connected' ? 'border-emerald-500/40 bg-emerald-950/20' :
        'border-slate-700 bg-slate-900/40'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">EB Office GSM Status</p>
            <div className="flex items-center gap-2">
              <motion.div
                className={`w-2.5 h-2.5 rounded-full ${eb.bg}`}
                animate={ebStatus === 'alert' ? { scale: [1, 1.4, 1], opacity: [1, 0.5, 1] } : {}}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              <span className={`text-sm font-bold ${eb.text}`}>{eb.label}</span>
            </div>
          </div>
          <span className="text-2xl">🏢</span>
        </div>
      </div>
    </div>
  );
}

function StatusIndicator({
  label,
  active,
  activeColor,
  icon,
  activeText,
  inactiveText,
  blink = false,
}: {
  label: string;
  active: boolean;
  activeColor: string;
  icon: string;
  activeText: string;
  inactiveText: string;
  blink?: boolean;
}) {
  return (
    <div className={`rounded-lg p-2 border ${
      active ? 'border-slate-600/60 bg-slate-800/60' : 'border-slate-800 bg-slate-900/40'
    }`}>
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-sm">{icon}</span>
        <span className="text-[10px] text-slate-500 uppercase tracking-wider">{label}</span>
      </div>
      <motion.span
        className={`text-xs font-bold ${active ? activeColor : 'text-slate-600'}`}
        animate={blink && active ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
        transition={blink ? { duration: 0.6, repeat: Infinity } : {}}
      >
        {active ? activeText : inactiveText}
      </motion.span>
    </div>
  );
}
