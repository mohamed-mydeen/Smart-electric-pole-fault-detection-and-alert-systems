'use client';

import { motion } from 'framer-motion';
import { useSimulation } from '@/context/SimulationContext';

const cards = [
  { label: 'Current Flow', key: 'current', unit: 'A', icon: '⚡', max: 20, warn: 0.5 },
  { label: 'Tilt Angle', key: 'tiltAngle', unit: '°', icon: '📐', max: 90, warn: 15 },
  { label: 'Water Level', key: 'waterLevel', unit: '%', icon: '💧', max: 100, warn: 30 },
  { label: 'Voltage', key: 'voltage', unit: 'V', icon: '🔌', max: 250, warn: 200 },
  { label: 'Temperature', key: 'temperature', unit: '°C', icon: '🌡️', max: 60, warn: 45 },
  { label: 'Humidity', key: 'humidity', unit: '%', icon: '💨', max: 100, warn: 80 },
];

export function SensorCards() {
  const { state } = useSimulation();
  const { sensorData } = state;

  return (
    <div className="grid grid-cols-2 gap-2">
      {cards.map((card) => {
        const value = sensorData[card.key as keyof typeof sensorData];
        const pct = Math.min((value / card.max) * 100, 100);
        const isWarn = value < card.warn && (card.key === 'current' || card.key === 'voltage');
        const isHighWarn = value > card.warn && (card.key !== 'current' && card.key !== 'voltage');
        const isAlert = isWarn || isHighWarn;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`relative overflow-hidden rounded-xl p-3 border ${
              isAlert
                ? 'border-red-500/50 bg-red-950/30'
                : 'border-cyan-800/40 bg-slate-900/60'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-lg">{card.icon}</span>
              <motion.span
                key={`${card.key}-${value}`}
                initial={{ scale: 1.2, color: isAlert ? '#ff4444' : '#00ddff' }}
                animate={{ scale: 1, color: isAlert ? '#ff6666' : '#22ccee' }}
                className="text-sm font-bold font-mono"
              >
                {typeof value === 'number' ? value.toFixed(1) : value}
                <span className="text-xs text-slate-400 ml-0.5">{card.unit}</span>
              </motion.span>
            </div>

            <p className="text-xs text-slate-400 mb-1.5">{card.label}</p>

            {/* Progress bar */}
            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  isAlert ? 'bg-red-500' : 'bg-cyan-500'
                }`}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {isAlert && (
              <motion.div
                className="absolute inset-0 border border-red-500/30 rounded-xl"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
