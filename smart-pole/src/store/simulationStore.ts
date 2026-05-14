export type ScenarioType = 'normal' | 'wireCut' | 'flood' | 'tilt';

export interface SensorData {
  current: number;
  tiltAngle: number;
  waterLevel: number;
  voltage: number;
  temperature: number;
  humidity: number;
}

export interface FaultLog {
  id: string;
  timestamp: Date;
  type: string;
  severity: 'info' | 'warning' | 'critical';
  message: string;
}

export interface SimulationState {
  scenario: ScenarioType;
  isRunning: boolean;
  powerActive: boolean;
  greenLED: boolean;
  redLED: boolean;
  buzzerActive: boolean;
  relayOn: boolean;
  lcdMessage: string;
  alertSent: boolean;
  sensorData: SensorData;
  faultLogs: FaultLog[];
  ebStatus: 'connected' | 'alert' | 'offline';
  animationPhase: number;
}

export const defaultSensorData: SensorData = {
  current: 12.4,
  tiltAngle: 0.2,
  waterLevel: 5,
  voltage: 230,
  temperature: 32,
  humidity: 65,
};

export const defaultState: SimulationState = {
  scenario: 'normal',
  isRunning: false,
  powerActive: true,
  greenLED: true,
  redLED: false,
  buzzerActive: false,
  relayOn: true,
  lcdMessage: 'SYSTEM NORMAL',
  alertSent: false,
  sensorData: defaultSensorData,
  faultLogs: [],
  ebStatus: 'connected',
  animationPhase: 0,
};
