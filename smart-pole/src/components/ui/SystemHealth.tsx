'use client';

import { motion } from 'framer-motion';
import { useSimulation } from '@/context/SimulationContext';

const healthItems = [
  { key: 'esp32', label: 'ESP32 MCU', icon: '🔲' },
  { key: 'gsm', label: 'GSM Module', icon: '📱' },
  { key: 'current', label: 'Current Sensor', icon: '⚡' },
  { key: 'water', label: 'Water Sensor', icon: '💧' },
  { key: 'tilt', label: 'Tilt Sensor', icon: '📐' },
  { key: 'relay', label: 'Relay Module', icon: '🔄' },
];

export function SystemHealth() {
  const { state } = useSimulation();
  const { powerActive, scenario } = state;

  const getHealth = (key: string): 'ok' | 'warn' | 'error' => {
    if (!powerActive) return 'error';
    if (scenario === 'wireCut' && key === 'current') return 'warn';
    if (scenario === 'flood' && key === 'water') return 'warn';
    if (scenario === 'tilt' && key === 'tilt') return 'warn';
    return 'ok';
  };

  const healthColor = {
    ok: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
    warn: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
    error: 'text-red-400 bg-red-500/20 border-red-500/30',
  };

  const healthDot = {
    ok: 'bg-emerald-500',
    warn: 'bg-amber-500',
    error: 'bg-red-500',
  };

  const healthLabel = {
    ok: 'OK',
    warn: 'ALERT',
    error: 'FAULT',
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
        System Health
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {healthItems.map((item) => {
          const h = getHealth(item.key);
          return (
            <motion.div
              key={item.key}
              layout
              className={`rounded-lg p-2.5 border ${healthColor[h]} flex items-center gap-2`}
            >
              <span className="text-base">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-400 truncate">{item.label}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <motion.div
                    className={`w-1.5 h-1.5 rounded-full ${healthDot[h]}`}
                    animate={h !== 'ok' ? { scale: [1, 1.5, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <span className="text-[10px] font-bold">{healthLabel[h]}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
