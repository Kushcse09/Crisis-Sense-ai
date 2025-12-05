import { CrisisLog, BlockchainSnapshot } from '@/types';

const LOGS_KEY = 'crisis_logs';
const SNAPSHOTS_KEY = 'crisis_snapshots';

export function saveLogs(logs: CrisisLog[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  }
}

export function loadLogs(): CrisisLog[] {
  if (typeof window === 'undefined') return [];
  
  const data = localStorage.getItem(LOGS_KEY);
  if (!data) return [];
  
  try {
    const logs = JSON.parse(data);
    return logs.map((log: any) => ({
      ...log,
      timestamp: new Date(log.timestamp),
    }));
  } catch {
    return [];
  }
}

export function addLog(log: Omit<CrisisLog, 'id' | 'timestamp'>): CrisisLog {
  const logs = loadLogs();
  const newLog: CrisisLog = {
    ...log,
    id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date(),
  };
  
  logs.push(newLog);
  saveLogs(logs);
  
  return newLog;
}

export function saveSnapshot(snapshot: BlockchainSnapshot): void {
  if (typeof window === 'undefined') return;
  
  const snapshots = loadSnapshots();
  snapshots.push(snapshot);
  localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(snapshots));
}

export function loadSnapshots(): BlockchainSnapshot[] {
  if (typeof window === 'undefined') return [];
  
  const data = localStorage.getItem(SNAPSHOTS_KEY);
  if (!data) return [];
  
  try {
    const snapshots = JSON.parse(data);
    return snapshots.map((snapshot: any) => ({
      ...snapshot,
      timestamp: new Date(snapshot.timestamp),
    }));
  } catch {
    return [];
  }
}
