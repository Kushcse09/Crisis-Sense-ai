'use client';

import { CrisisLog } from '@/types';
import { format } from 'date-fns';

interface LogListProps {
  logs: CrisisLog[];
}

export default function LogList({ logs }: LogListProps) {
  const recentLogs = logs.slice(-10).reverse();

  return (
    <div className="bg-gray-900/50 rounded-lg p-6 border border-neon-green/30">
      <h3 className="text-lg font-semibold mb-4 text-neon-green">Recent Check-Ins</h3>
      <div className="space-y-3">
        {recentLogs.map((log) => (
          <div 
            key={log.id} 
            className="p-3 bg-gray-800/50 rounded border border-gray-700 hover:border-neon-green/50 transition-all"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm text-gray-400">
                {format(new Date(log.timestamp), 'MMM dd, yyyy HH:mm')}
              </span>
              <span className="text-xs px-2 py-1 rounded bg-neon-green/20 text-neon-green">
                Mood: {log.mood}/10
              </span>
            </div>
            {log.notes && (
              <p className="text-sm text-gray-300 line-clamp-2">{log.notes}</p>
            )}
            <div className="flex gap-3 mt-2 text-xs text-gray-400">
              <span>Sleep: {log.sleepHours}h</span>
              <span>Work: {log.workHours}h</span>
              <span>Anxiety: {log.anxietyScore}/10</span>
              <span>Social: {log.socialActivity}/10</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
