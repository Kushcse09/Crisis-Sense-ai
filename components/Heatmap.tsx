'use client';

import { CrisisLog } from '@/types';
import { calculateBaselineStress } from '@/ai/analyzer';

interface HeatmapProps {
  logs: CrisisLog[];
}

export default function Heatmap({ logs }: HeatmapProps) {
  const recentLogs = logs.slice(-7);
  
  const getColor = (stress: number) => {
    if (stress >= 70) return '#ff3366';
    if (stress >= 40) return '#ffaa00';
    return '#00ccff';
  };

  return (
    <div className="bg-gray-900/50 rounded-lg p-6 border border-neon-purple/30">
      <h3 className="text-lg font-semibold mb-4 text-neon-purple">7-Day Crisis Heatmap</h3>
      <div className="grid grid-cols-7 gap-2">
        {recentLogs.map((log, index) => {
          const stress = calculateBaselineStress(log);
          const color = getColor(stress);
          
          return (
            <div key={log.id} className="flex flex-col items-center">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center font-bold transition-all hover:scale-110 cursor-pointer"
                style={{ 
                  backgroundColor: color,
                  boxShadow: `0 0 15px ${color}80`,
                }}
                title={`Day ${index + 1}: ${stress.toFixed(0)}% stress`}
              >
                {stress.toFixed(0)}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {new Date(log.timestamp).toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
