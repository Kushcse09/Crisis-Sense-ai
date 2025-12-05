'use client';

import { BlockchainSnapshot } from '@/types';
import { format } from 'date-fns';
import { getSeverityColor } from '@/ai/severityExplainer';

interface SnapshotTimelineProps {
  snapshots: BlockchainSnapshot[];
}

export default function SnapshotTimeline({ snapshots }: SnapshotTimelineProps) {
  const sortedSnapshots = [...snapshots].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="space-y-4">
      {sortedSnapshots.map((snapshot, index) => {
        const color = getSeverityColor(snapshot.severity);
        
        return (
          <div 
            key={snapshot.snapshotId}
            className="relative pl-8 pb-8 border-l-2"
            style={{ borderColor: `${color}40` }}
          >
            <div 
              className="absolute left-0 top-0 w-4 h-4 rounded-full -translate-x-[9px]"
              style={{ 
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}`,
              }}
            />
            
            <div className="bg-gray-800/50 rounded-lg p-4 border" style={{ borderColor: `${color}40` }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="text-sm text-gray-400">
                    {format(new Date(snapshot.timestamp), 'MMM dd, yyyy HH:mm')}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {snapshot.mock ? '[Mock Ledger]' : '[Blockchain]'}
                  </div>
                </div>
                <span 
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ 
                    backgroundColor: `${color}20`,
                    color,
                  }}
                >
                  {snapshot.severity.toUpperCase()}
                </span>
              </div>
              
              <p className="text-sm text-gray-300 mb-2">{snapshot.summary}</p>
              
              <div className="text-xs text-gray-500 space-y-1">
                <div>ID: {snapshot.snapshotId}</div>
                {snapshot.txHash && <div>TX: {snapshot.txHash.slice(0, 20)}...</div>}
              </div>
            </div>
          </div>
        );
      })}
      
      {sortedSnapshots.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No snapshots recorded yet. Create your first crisis snapshot from the dashboard.
        </div>
      )}
    </div>
  );
}
