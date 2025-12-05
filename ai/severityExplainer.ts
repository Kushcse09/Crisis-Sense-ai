import { SeverityLevel } from '@/types';

export function getSeverityColor(severity: SeverityLevel): string {
  switch (severity) {
    case 'high':
      return '#ff3366';
    case 'medium':
      return '#ffaa00';
    case 'low':
      return '#00ccff';
  }
}

export function getSeverityLabel(severity: SeverityLevel): string {
  switch (severity) {
    case 'high':
      return 'High Risk';
    case 'medium':
      return 'Moderate Risk';
    case 'low':
      return 'Low Risk';
  }
}

export function getSeverityDescription(severity: SeverityLevel): string {
  switch (severity) {
    case 'high':
      return 'Immediate attention needed. Multiple crisis indicators detected.';
    case 'medium':
      return 'Warning signs present. Take preventive action soon.';
    case 'low':
      return 'Wellbeing appears stable. Continue monitoring.';
  }
}

export function getSeverityIcon(severity: SeverityLevel): string {
  switch (severity) {
    case 'high':
      return '[!]';
    case 'medium':
      return '[*]';
    case 'low':
      return '[OK]';
  }
}
