import { SystemMode, DistressLevel, WebhookConfig, SystemState, Metric, Task } from './types';

export const INITIAL_WEBHOOKS: WebhookConfig = {
  googleSheets: '',
  notion: '',
  clickUp: '',
  googleCalendar: '',
  googleDrive: '',
  n8nOrchestrator: ''
};

export const INITIAL_SYSTEM_STATE: SystemState = {
  mode: SystemMode.SIMULATION,
  distressLevel: DistressLevel.BASELINE,
  lastSync: new Date().toISOString(),
  webhooks: INITIAL_WEBHOOKS,
  userConsentGiven: false
};

export const MOCK_METRICS: Metric[] = [
  { id: '1', label: 'Liquidity', value: '1.2', target: '1.5', status: 'warning', unit: 'x', delta: '-0.3' },
  { id: '2', label: 'Burn Rate', value: '12.5k', target: '10k', status: 'critical', unit: '$', delta: '+25%' },
  { id: '3', label: 'Sleep Eff.', value: '82', target: '90', status: 'stable', unit: '%', delta: '-1%' },
  { id: '4', label: 'Deep Work', value: '1.5', target: '4.0', status: 'critical', unit: 'hrs', delta: '-2.5' },
];

export const NAVIGATION_ITEMS = [
  { id: 'overview', label: 'CMD INTERFACE' },
  { id: 'finance', label: 'FINANCE' },
  { id: 'habits', label: 'HABITS & LIFE' },
  { id: 'startup', label: 'STARTUP WAR ROOM' },
  { id: 'work', label: 'WORK' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'calendar', label: 'CALENDAR' },
  { id: 'learning', label: 'LEARNING' },
  { id: 'settings', label: 'CONFIG' },
];

export const HABIT_RADAR_DATA = [
  { subject: 'Health', A: 120, fullMark: 150 },
  { subject: 'Intellect', A: 98, fullMark: 150 },
  { subject: 'Finance', A: 86, fullMark: 150 },
  { subject: 'Social', A: 99, fullMark: 150 },
  { subject: 'Spirit', A: 85, fullMark: 150 },
  { subject: 'Career', A: 65, fullMark: 150 },
];

export const MOCK_TASKS: Task[] = [
    { id: '1', title: 'Deep Work Block', status: 'completed', start: '06:00', end: '10:00', impact: 'high', due: new Date().toISOString() },
    { id: '2', title: 'Investor Update', status: 'pending', start: '11:00', end: '12:00', impact: 'high', due: new Date().toISOString() },
    { id: '3', title: 'Team Sync', status: 'pending', start: '13:00', end: '14:00', impact: 'medium', due: new Date().toISOString() },
    { id: '4', title: 'Gym - Legs', status: 'pending', start: '17:00', end: '18:30', impact: 'medium', due: new Date().toISOString() },
    { id: '5', title: 'Read Financial Reports', status: 'overdue', start: '19:00', end: '20:00', impact: 'low', due: new Date().toISOString() },
];