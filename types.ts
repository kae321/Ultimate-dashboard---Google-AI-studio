export enum SystemMode {
  SIMULATION = 'SIMULATION',
  LIVE = 'LIVE',
  BRUTAL = 'BRUTAL'
}

export enum DistressLevel {
  BASELINE = 0,
  STRAIN = 1,
  DISTRESS = 2,
  INSTABILITY = 3,
  CRITICAL = 4
}

export interface Metric {
  id: string;
  label: string;
  value: number | string;
  target?: number | string;
  unit?: string;
  status: 'stable' | 'warning' | 'critical' | 'progress';
  trend?: 'up' | 'down' | 'flat';
  delta?: string;
}

export interface WebhookConfig {
  googleSheets: string;
  notion: string;
  clickUp: string;
  googleCalendar: string;
  googleDrive: string;
  n8nOrchestrator: string;
}

export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed' | 'overdue';
  due: string; // ISO date
  start?: string; // ISO Time
  end?: string; // ISO Time
  impact: 'high' | 'medium' | 'low';
}

export interface Project {
    id: string;
    name: string;
    progress: number;
    status: 'active' | 'hold' | 'completed';
    tasksTotal: number;
    tasksCompleted: number;
    dependencies: string[];
}

export interface SystemState {
  mode: SystemMode;
  distressLevel: DistressLevel;
  lastSync: string;
  webhooks: WebhookConfig;
  userConsentGiven: boolean;
}

export interface StartupMetric {
    category: string;
    label: string;
    value: string;
    trend: string;
    description?: string;
}