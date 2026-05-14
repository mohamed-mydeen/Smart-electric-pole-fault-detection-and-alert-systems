'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import {
  SimulationState,
  ScenarioType,
  FaultLog,
  defaultState,
  defaultSensorData,
} from '@/store/simulationStore';

interface SimulationContextType {
  state: SimulationState;
  runScenario: (scenario: ScenarioType) => void;
  resetSimulation: () => void;
  addFaultLog: (log: Omit<FaultLog, 'id' | 'timestamp'>) => void;
}

const SimulationContext = createContext<SimulationContextType | null>(null);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SimulationState>(defaultState);
  const timerRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timerRef.current.forEach(clearTimeout);
    timerRef.current = [];
  };

  const addFaultLog = useCallback((log: Omit<FaultLog, 'id' | 'timestamp'>) => {
    setState(prev => ({
      ...prev,
      faultLogs: [
        { ...log, id: Math.random().toString(36).slice(2), timestamp: new Date() },
        ...prev.faultLogs.slice(0, 19),
      ],
    }));
  }, []);

  const schedule = (fn: () => void, delay: number) => {
    const t = setTimeout(fn, delay);
    timerRef.current.push(t);
  };

  const runScenario = useCallback((scenario: ScenarioType) => {
    clearTimers();

    if (scenario === 'normal') {
      setState({
        ...defaultState,
        faultLogs: [],
      });
      return;
    }

    setState(prev => ({
      ...prev,
      scenario,
      isRunning: true,
      animationPhase: 1,
    }));

    if (scenario === 'wireCut') {
      setState(prev => ({ ...prev, scenario, isRunning: true, animationPhase: 1 }));

      schedule(() => {
        setState(prev => ({
          ...prev,
          animationPhase: 2,
          sensorData: { ...prev.sensorData, current: 0, voltage: 0 },
        }));
      }, 1500);

      schedule(() => {
        setState(prev => ({
          ...prev,
          animationPhase: 3,
          powerActive: false,
          greenLED: false,
          redLED: true,
          buzzerActive: true,
          relayOn: false,
          lcdMessage: 'WIRE CUT DETECTED',
          ebStatus: 'alert',
        }));
        addFaultLog({ type: 'Wire Cut', severity: 'critical', message: 'Abnormal current interruption detected. Wire cut or live wire fall event.' });
      }, 3000);

      schedule(() => {
        setState(prev => ({ ...prev, alertSent: true }));
        addFaultLog({ type: 'Alert Sent', severity: 'warning', message: 'Emergency alert dispatched to EB Office via GSM/IoT.' });
      }, 4500);
    }

    if (scenario === 'flood') {
      schedule(() => {
        setState(prev => ({
          ...prev,
          animationPhase: 2,
          sensorData: { ...prev.sensorData, waterLevel: 45, humidity: 98 },
        }));
        addFaultLog({ type: 'Water Leakage', severity: 'warning', message: 'Water sensor threshold exceeded. Rain/flood condition detected.' });
      }, 1000);

      schedule(() => {
        setState(prev => ({
          ...prev,
          animationPhase: 3,
          powerActive: false,
          greenLED: false,
          redLED: true,
          buzzerActive: true,
          relayOn: false,
          lcdMessage: 'FLOOD DETECTED',
          ebStatus: 'alert',
          sensorData: { ...prev.sensorData, waterLevel: 85, current: 0, voltage: 0 },
        }));
        addFaultLog({ type: 'Flood Alert', severity: 'critical', message: 'Flood condition confirmed. Emergency power cutoff activated.' });
      }, 3500);

      schedule(() => {
        setState(prev => ({ ...prev, alertSent: true }));
        addFaultLog({ type: 'Alert Sent', severity: 'warning', message: 'Flood emergency alert sent to EB Office.' });
      }, 5000);
    }

    if (scenario === 'tilt') {
      schedule(() => {
        setState(prev => ({
          ...prev,
          animationPhase: 2,
          sensorData: { ...prev.sensorData, tiltAngle: 35 },
        }));
        addFaultLog({ type: 'Tilt Detected', severity: 'warning', message: 'Pole tilt angle exceeds safe threshold (35°).' });
      }, 800);

      schedule(() => {
        setState(prev => ({
          ...prev,
          animationPhase: 3,
          powerActive: false,
          greenLED: false,
          redLED: true,
          buzzerActive: true,
          relayOn: false,
          lcdMessage: 'POLE TILT ALERT',
          ebStatus: 'alert',
          sensorData: { ...prev.sensorData, tiltAngle: 72, current: 0, voltage: 0 },
        }));
        addFaultLog({ type: 'Tilt Critical', severity: 'critical', message: 'Pole tilt accident! Immediate power cutoff executed.' });
      }, 2500);

      schedule(() => {
        setState(prev => ({ ...prev, alertSent: true }));
        addFaultLog({ type: 'Alert Sent', severity: 'warning', message: 'Pole tilt emergency alert sent to EB Office.' });
      }, 4000);
    }
  }, [addFaultLog]);

  const resetSimulation = useCallback(() => {
    clearTimers();
    setState({ ...defaultState, sensorData: { ...defaultSensorData } });
  }, []);

  return (
    <SimulationContext.Provider value={{ state, runScenario, resetSimulation, addFaultLog }}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) throw new Error('useSimulation must be inside SimulationProvider');
  return ctx;
}
