'use client';

import { SeverityLevel } from '@/types';
import { getSeverityColor, getSeverityLabel, getSeverityDescription, getSeverityIcon } from '@/ai/severityExplainer';

interface SeverityCardProps {
  severity: SeverityLevel;
  risk: number;
}

export default function SeverityCard({ severity, risk }: SeverityCardProps) {
  const color = getSeverityColor(severity);
  const label = getSeverityLabel(severity);
  const description = getSeverityDescription(severity);
  const icon = getSeverityIcon(severity);

  return (
    <div 
      className="p-6 rounded-lg border-2 transition-all duration-300 hover:scale-105"
      style={{ 
        borderColor: color,
        boxShadow: `0 0 20px ${color}40`,
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-4xl">{icon}</span>
        <div className="text-right">
          <div className="text-3xl font-bold" style={{ color }}>{risk.toFixed(0)}%</div>
          <div className="text-sm text-gray-400">Crisis Risk</div>
        </div>
      </div>
      <div className="text-xl font-semibold mb-2" style={{ color }}>{label}</div>
      <div className="text-gray-300 text-sm">{description}</div>
    </div>
  );
}
