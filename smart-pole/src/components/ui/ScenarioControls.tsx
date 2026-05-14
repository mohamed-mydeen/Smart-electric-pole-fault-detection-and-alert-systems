'use client';

import { motion } from 'framer-motion';
import { useSimulation } from '@/context/SimulationContext';
import { ScenarioType } from '@/store/simulationStore';

const scenarios: {
  id: ScenarioType;
  label: string;
  icon: string;
  desc: string;
  color: string;
  border: string;
  glow: string;
}[] = [
  {
    id: 'normal',
    label: 'Normal Operation',
    icon: '✅',
    desc: 'All systems nominal',
    color: 'from-emerald-900/60 to-emerald-800/40',
    border: 'border-emerald-500/50',
    glow: 'shadow-emerald-500/20',
  },
  {
    id: 'wireCut',
    label: 'Wire Cut / Live Fall',
    icon: '⚡',
    desc: 'Wire snap & spark',
    color: 'from-orange-900/60 to-red-900/40',
    border: 'border-orange-500/50',
    glow: 'shadow-orange-500/20',
  },
  {
    id: 'flood',
    label: 'Rain / Flood',
    icon: '🌧️',
    desc: 'Water level rising',
    color: 'from-blue-900/60 to-cyan-900/40',
    border: 'border-blue-500/50',
    glow: 'shadow-blue-500/20',
  },
  {
    id: 'tilt',
    label: 'Pole Tilt Accident',
    icon: '⚠️',
    desc: 'Structural failure',
    color: 'from-yellow-900/60 to-amber-900/40',
    border: 'border-yellow-500/50',
    glow: 'shadow-yellow-500/20',
  },
];

export function ScenarioControls() {
  const { state, runScenario, resetSimulation } = useSimulation();
  const { scenario, isRunning } = state;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Simulation Scenarios
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetSimulation}
          className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-slate-400 hover:text-white hover:border-slate-400 transition-colors"
        >
          Reset
        </motion.button>
      </div>

      {scenarios.map((sc) => (
        <motion.button
          key={sc.id}
          whileHover={{ scale: 1.02, x: 3 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => runScenario(sc.id)}
          className={`w-full text-left rounded-xl p-3 bg-gradient-to-r ${sc.color} border ${sc.border} shadow-lg ${sc.glow} transition-all duration-200 ${
            scenario === sc.id ? 'ring-1 ring-white/20' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{sc.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white">{sc.label}</p>
              <p className="text-xs text-slate-400">{sc.desc}</p>
            </div>
            {scenario === sc.id && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full flex-shrink-0"
              />
            )}
          </div>
        </motion.button>
      ))}
    </div>
  );
}
