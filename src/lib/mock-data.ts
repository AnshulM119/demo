import type { Metric, Alert, Sensor, Kpi } from './types';
import {
  BarChart,
  Target,
  Thermometer,
  Cloud,
  Droplets,
  Building,
  AlertTriangle,
  Zap,
  CheckCircle,
  Clock,
} from 'lucide-react';

export const metrics: Metric[] = [
  {
    title: 'SDG Score',
    value: '8.2 / 10',
    change: '+0.5',
    changeType: 'increase',
    icon: Target,
  },
  {
    title: 'CO₂ Saved',
    value: '1,200 tons',
    change: '+12%',
    changeType: 'increase',
    icon: Cloud,
  },
  {
    title: 'Energy Usage',
    value: '45 MWh',
    change: '-5%',
    changeType: 'decrease',
    icon: Zap,
  },
  {
    title: 'Water Usage',
    value: '8,000 m³',
    change: '-2%',
    changeType: 'decrease',
    icon: Droplets,
  },
];

export const alerts: Alert[] = [
  {
    id: '1',
    severity: 'Critical',
    sensor: 'Turbine A-1',
    message: 'Pressure exceeds maximum threshold',
    timestamp: '2 mins ago',
  },
  {
    id: '2',
    severity: 'High',
    sensor: 'Cooling Unit B-3',
    message: 'Temperature rising rapidly',
    timestamp: '15 mins ago',
  },
  {
    id: '3',
    severity: 'Medium',
    sensor: 'Flow Meter C-2',
    message: 'Inconsistent readings detected',
    timestamp: '1 hour ago',
  },
  {
    id: '4',
    severity: 'Low',
    sensor: 'Generator D-5',
    message: 'Minor vibration anomaly',
    timestamp: '3 hours ago',
  },
];

export const sensors: Sensor[] = [
  {
    id: 'S001',
    name: 'Turbine A-1 Pressure',
    status: 'Online',
    value: 120,
    unit: 'PSI',
    timestamp: '2024-05-23 14:05:12',
    location: 'Sector A, Unit 1',
  },
  {
    id: 'S002',
    name: 'Cooling Unit B-3 Temp',
    status: 'Warning',
    value: 85,
    unit: '°C',
    timestamp: '2024-05-23 14:04:58',
    location: 'Sector B, Unit 3',
  },
  {
    id: 'S003',
    name: 'Flow Meter C-2',
    status: 'Online',
    value: 500,
    unit: 'm³/h',
    timestamp: '2024-05-23 14:05:01',
    location: 'Sector C, Unit 2',
  },
  {
    id: 'S004',
    name: 'Generator D-5 Vibration',
    status: 'Offline',
    value: 0.2,
    unit: 'g',
    timestamp: '2024-05-23 13:55:30',
    location: 'Sector D, Unit 5',
  },
    {
    id: 'S005',
    name: 'Air Quality E-1 CO2',
    status: 'Online',
    value: 450,
    unit: 'ppm',
    timestamp: '2024-05-23 14:06:00',
    location: 'Sector E, Unit 1',
  },
];

export const kpis: Kpi[] = [
    {
        id: 'kpi-1',
        title: 'SDG 9: Industry, Innovation, and Infrastructure',
        description: 'Upgrade infrastructure and retrofit industries to make them sustainable.',
        goal: 100,
        current: 75,
        sdg: 9
    },
    {
        id: 'kpi-2',
        title: 'SDG 11: Sustainable Cities and Communities',
        description: 'Reduce the adverse per capita environmental impact of cities.',
        goal: 100,
        current: 60,
        sdg: 11
    },
    {
        id: 'kpi-3',
        title: 'SDG 12: Responsible Consumption and Production',
        description: 'Achieve the sustainable management and efficient use of natural resources.',
        goal: 100,
        current: 82,
        sdg: 12
    },
    {
        id: 'kpi-4',
        title: 'SDG 13: Climate Action',
        description: 'Integrate climate change measures into national policies, strategies and planning.',
        goal: 100,
        current: 90,
        sdg: 13
    }
];
