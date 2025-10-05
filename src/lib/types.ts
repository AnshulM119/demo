import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  active?: boolean;
};

export type Metric = {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: LucideIcon;
};

export type Alert = {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  sensor: string;
  message: string;
  timestamp: string;
};

export type Sensor = {
  id: string;
  name: string;
  status: 'Online' | 'Offline' | 'Warning';
  value: number;
  unit: string;
  timestamp: string;
  location: string;
};

export type Kpi = {
  id: string;
  title: string;
  description: string;
  goal: number;
  current: number;
  sdg: number;
};
