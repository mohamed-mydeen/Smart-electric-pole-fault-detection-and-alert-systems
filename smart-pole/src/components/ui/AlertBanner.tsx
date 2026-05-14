'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSimulation } from '@/context/SimulationContext';

export function AlertBanner() {
  const { state } = useSimulation();
  const { scenario, animationPhase, lcdMessage, redLED } = state;

  const isAlert = scenario !== 'normal' && animationPhase >= 3;

  const alertConfig = {
    wireCut: {
      title: '🚨 WIRE CUT DETECTED',
      msg: 'Abnormal current interruption — live wire fall event. Power cut. Emergency alert sent to EB Office.',
      color: 'from-red-900/80 to-orange-900/60',
      border: 'border-red-500',
    },
    flood: {
      title: '🌊 FLOOD CONDITION ALERT',
      msg: 'Water level critical — flood/leakage detected. Emergency shutdown activated. EB Office notified.',
      color: 'from-blue-900/80 to-cyan-900/60',
      border: 'border-blue-500',
    },
    tilt: {
      title: '⚠️ POLE TILT ACCIDENT',
      msg: 'Structural tilt exceeds safe limit. Immediate power cutoff. Emergency alert dispatched to EB Office.',
      color: 'from-amber-900/80 to-yellow-900/60',
      border: 'border-amber-500',
    },
  };

  const config = scenario !== 'normal' ? alertConfig[scenario as keyof typeof alertConfig] : null;

  return (
    <AnimatePresence>
      {isAlert && config && (
        <motion.div
          initial={{ opacity: 0, y: -20, scaleY: 0.8 }}
          animate={{ opacity: 1, y: 0, scaleY: 1 }}
          exit={{ opacity: 0, y: -20 }}
          className={`relative overflow-hidden rounded-xl p-4 bg-gradient-to-r ${config.color} border-2 ${config.border}`}
        >
          {/* Pulsing overlay */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${config.color} opacity-30`}
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 1, repeat: Infinity }}
          />

          <div className="relative z-10">
            <motion.h2
              className="text-base font-bold text-white mb-1"
              animate={redLED ? { opacity: [1, 0.6, 1] } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              {config.title}
            </motion.h2>
            <p className="text-xs text-slate-300 leading-relaxed">{config.msg}</p>

            <div className="flex gap-3 mt-3">
              <div className="flex items-center gap-1.5 bg-black/30 rounded-lg px-2 py-1">
                <span className="text-xs">🔴 Red LED</span>
                <span className="text-[10px] text-red-400 font-bold">BLINKING</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/30 rounded-lg px-2 py-1">
                <span className="text-xs">🔔 Buzzer</span>
                <span className="text-[10px] text-amber-400 font-bold">ALARM</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/30 rounded-lg px-2 py-1">
                <span className="text-xs">📡 GSM</span>
                <span className="text-[10px] text-purple-400 font-bold">SENT</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
