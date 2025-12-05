'use client';

import { useEffect, useState } from 'react';
import { CrisisLog } from '@/types';
import { loadLogs } from '@/data/storage';
import { predictCrisis } from '@/ai/crisisPredictor';
import ARForecast from '@/components/ARForecast';
import { useRouter } from 'next/navigation';

export default function ARViewerPage() {
  const [forecast, setForecast] = useState<number[]>([]);
  const router = useRouter();

  useEffect(() => {
    const logs = loadLogs();
    
    if (logs.length === 0) {
      return;
    }
    
    const prediction = predictCrisis(logs);
    setForecast(prediction.forecast);
  }, []);

  if (forecast.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center py-20">
          <div className="text-6xl mb-4">[AR]</div>
          <h2 className="text-2xl font-bold mb-4">No Forecast Available</h2>
          <p className="text-gray-400 mb-8">Create check-ins to generate your AR mood forecast</p>
          <button
            onClick={() => router.push('/log')}
            className="px-8 py-3 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg font-semibold hover:opacity-90"
          >
            Start Check-In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">
          AR Forecast Viewer
        </h1>
        <p className="text-gray-400">Immersive visualization of your 7-day crisis forecast</p>
      </div>

      <ARForecast forecast={forecast} />

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-900/50 rounded-lg border border-calm/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-6 h-6 rounded-full bg-calm" style={{ boxShadow: '0 0 10px #00ccff' }} />
            <span className="font-semibold text-calm">Low Risk</span>
          </div>
          <p className="text-sm text-gray-400">Stress levels below 40%</p>
        </div>

        <div className="p-4 bg-gray-900/50 rounded-lg border border-warning/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-6 h-6 rounded-full bg-warning" style={{ boxShadow: '0 0 10px #ffaa00' }} />
            <span className="font-semibold text-warning">Medium Risk</span>
          </div>
          <p className="text-sm text-gray-400">Stress levels 40-70%</p>
        </div>

        <div className="p-4 bg-gray-900/50 rounded-lg border border-danger/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-6 h-6 rounded-full bg-danger" style={{ boxShadow: '0 0 10px #ff3366' }} />
            <span className="font-semibold text-danger">High Risk</span>
          </div>
          <p className="text-sm text-gray-400">Stress levels above 70%</p>
        </div>
      </div>
    </div>
  );
}
