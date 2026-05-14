'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { SimulationProvider } from '@/context/SimulationContext';
import { ScenarioControls } from '@/components/ui/ScenarioControls';
import { StatusPanel } from '@/components/ui/StatusPanel';
import { SensorCards } from '@/components/ui/SensorCards';
import { FaultLogPanel } from '@/components/ui/FaultLogPanel';
import { SystemHealth } from '@/components/ui/SystemHealth';
import { AlertBanner } from '@/components/ui/AlertBanner';

// Dynamic import to avoid SSR issues with Three.js
const Scene3D = dynamic(() => import('@/components/3d/Scene3D').then(m => ({ default: m.Scene3D })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-cyan-400 text-sm font-mono">Initializing 3D Engine...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  return (
    <SimulationProvider>
      <main className="h-screen w-screen flex flex-col overflow-hidden bg-[#080d14] grid-bg">

        {/* ── TOP HEADER ── */}
        <header className="flex-none h-14 flex items-center justify-between px-4 glass-panel border-b border-cyan-900/30 z-20">
          <div className="flex items-center gap-3">
            <div className="animated-border w-8 h-8 rounded-lg p-0.5">
              <div className="w-full h-full bg-[#080d14] rounded-md flex items-center justify-center text-lg">⚡</div>
            </div>
            <div>
              <h1 className="text-sm font-bold neon-cyan leading-tight">
                IoT Smart Electric Pole Safety System
              </h1>
              <p className="text-[10px] text-slate-500">ESP32 · GSM · Multi-Sensor · Real-Time Monitoring</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <LiveTicker />
            <div className="text-right">
              <p className="text-[10px] text-slate-500">COLLEGE MINI PROJECT</p>
              <p className="text-[10px] text-cyan-600 font-mono">v2.0 · 3D Simulation</p>
            </div>
          </div>
        </header>

        {/* ── MAIN CONTENT ── */}
        <div className="flex flex-1 overflow-hidden">

          {/* ── LEFT SIDEBAR ── */}
          <aside className="flex-none w-64 flex flex-col gap-3 p-3 overflow-y-auto custom-scroll glass-panel border-r border-cyan-900/20 z-10">
            <div className="corner-brackets">
              <SectionTitle label="Scenarios" icon="🎮" />
              <ScenarioControls />
            </div>
            <Divider />
            <div className="corner-brackets">
              <SectionTitle label="System Status" icon="📊" />
              <StatusPanel />
            </div>
          </aside>

          {/* ── 3D VIEWPORT ── */}
          <div className="flex-1 relative overflow-hidden">
            <Scene3D />

            {/* Scene overlay labels */}
            <div className="absolute top-3 left-3 pointer-events-none">
              <div className="glass-panel rounded-lg px-3 py-1.5 border border-cyan-800/30">
                <p className="text-[10px] text-cyan-600 font-mono uppercase tracking-wider">
                  🖱️ Drag to rotate · Scroll to zoom
                </p>
              </div>
            </div>

            {/* Pole Labels */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-16 pointer-events-none">
              <PoleLabel label="Normal Pole" sub="Left" />
              <PoleLabel label="Smart Pole" sub="ESP32 · Sensors · GSM" highlight />
              <PoleLabel label="Normal Pole" sub="Right" />
            </div>

            {/* Alert Banner */}
            <div className="absolute top-3 right-3 left-3 pointer-events-none">
              <AlertBanner />
            </div>
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <aside className="flex-none w-64 flex flex-col gap-3 p-3 overflow-y-auto custom-scroll glass-panel border-l border-cyan-900/20 z-10">
            <div className="corner-brackets">
              <SectionTitle label="Live Sensors" icon="📡" />
              <SensorCards />
            </div>
            <Divider />
            <div className="corner-brackets">
              <SectionTitle label="Health" icon="💊" />
              <SystemHealth />
            </div>
            <Divider />
            <div className="corner-brackets flex-1 min-h-0 flex flex-col">
              <SectionTitle label="Fault Logs" icon="📋" />
              <div className="flex-1 min-h-0">
                <FaultLogPanel />
              </div>
            </div>
          </aside>
        </div>

        {/* ── BOTTOM BAR ── */}
        <footer className="flex-none h-9 flex items-center justify-between px-4 glass-panel border-t border-cyan-900/30 text-[10px] text-slate-600">
          <span>IoT-Based Smart Electric Pole Safety &amp; Accident Prevention System — College Mini Project</span>
          <span className="font-mono">ESP32 · Current Sensor · Water Sensor · Tilt Sensor · GSM Module · Relay</span>
        </footer>
      </main>
    </SimulationProvider>
  );
}

function LiveTicker() {
  return (
    <div className="flex items-center gap-2">
      <motion.div
        className="w-2 h-2 rounded-full bg-emerald-500"
        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      <span className="text-xs text-emerald-400 font-mono">LIVE</span>
    </div>
  );
}

function SectionTitle({ label, icon }: { label: string; icon: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-sm">{icon}</span>
      <h2 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{label}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-cyan-800/40 to-transparent" />
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-gradient-to-r from-transparent via-cyan-800/30 to-transparent" />;
}

function PoleLabel({ label, sub, highlight = false }: { label: string; sub: string; highlight?: boolean }) {
  return (
    <div className={`text-center glass-panel rounded-lg px-3 py-1.5 border ${
      highlight ? 'border-cyan-500/40' : 'border-slate-700/40'
    }`}>
      <p className={`text-xs font-semibold ${highlight ? 'text-cyan-400 neon-cyan' : 'text-slate-400'}`}>{label}</p>
      <p className="text-[9px] text-slate-600">{sub}</p>
    </div>
  );
}
