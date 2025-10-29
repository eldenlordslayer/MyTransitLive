import { Colors } from './colors';

// Transport Line Definitions
export const TransportLines = {
  MRT_KJ: {
    code: 'MRT_KJ',
    name: 'Kajang Line',
    shortName: 'Kajang',
    type: 'MRT',
    color: Colors.lines.mrt_kajang,
    operator: 'RapidKL',
    icon: 'train',
  },
  MRT_PY: {
    code: 'MRT_PY',
    name: 'Putrajaya Line',
    shortName: 'Putrajaya',
    type: 'MRT',
    color: Colors.lines.mrt_putrajaya,
    operator: 'RapidKL',
    icon: 'train',
  },
  LRT_KJ: {
    code: 'LRT_KJ',
    name: 'Kelana Jaya Line',
    shortName: 'Kelana Jaya',
    type: 'LRT',
    color: Colors.lines.lrt_kelana,
    operator: 'RapidKL',
    icon: 'train-variant',
  },
  LRT_AG: {
    code: 'LRT_AG',
    name: 'Ampang Line',
    shortName: 'Ampang',
    type: 'LRT',
    color: Colors.lines.lrt_ampang,
    operator: 'RapidKL',
    icon: 'train-variant',
  },
  LRT_SBK: {
    code: 'LRT_SBK',
    name: 'Sri Petaling Line',
    shortName: 'Sri Petaling',
    type: 'LRT',
    color: Colors.lines.lrt_sri,
    operator: 'RapidKL',
    icon: 'train-variant',
  },
  MONO_KL: {
    code: 'MONO_KL',
    name: 'KL Monorail',
    shortName: 'Monorail',
    type: 'MONORAIL',
    color: Colors.lines.monorail,
    operator: 'RapidKL',
    icon: 'tram',
  },
};

// Transport Types
export const TransportTypes = {
  MRT: 'MRT',
  LRT: 'LRT',
  MONORAIL: 'MONORAIL',
  KTM: 'KTM',
  BUS: 'BUS',
};

// Service Status
export const ServiceStatus = {
  ON_TIME: 'ON_TIME',
  DELAYED: 'DELAYED',
  CANCELLED: 'CANCELLED',
  MAINTENANCE: 'MAINTENANCE',
};

// Alert Types
export const AlertTypes = {
  DELAY: 'DELAY',
  DISRUPTION: 'DISRUPTION',
  MAINTENANCE: 'MAINTENANCE',
  CLOSURE: 'CLOSURE',
  INFO: 'INFO',
};

// Alert Severity
export const AlertSeverity = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
};

export default TransportLines;
