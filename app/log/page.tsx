'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CheckInForm from '@/components/CheckInForm';
import { addLog } from '@/data/storage';

export default function LogPage() {
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: {
    mood: number;
    sleepHours: number;
    workHours: number;
    anxietyScore: number;
    socialActivity: number;
    notes: string;
  }) => {
    setSubmitting(true);
    
    try {
      addLog(data);
      alert('Check-in saved successfully!');
      router.push('/dashboard');
    } catch (error) {
      alert('Failed to save check-in');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-neon-pink to-neon-blue bg-clip-text text-transparent">
          Daily Check-In
        </h1>
        <p className="text-gray-400">Track your wellbeing to get personalized crisis predictions</p>
      </div>

      <div className="bg-gray-900/50 rounded-lg p-8 border border-neon-pink/30">
        <CheckInForm onSubmit={handleSubmit} />
      </div>

      <div className="mt-8 p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
        <p className="text-sm text-blue-200">
          <strong>Tip:</strong> Daily check-ins improve prediction accuracy. The more data you provide, the better CrisisSense AI can forecast potential crisis situations.
        </p>
      </div>
    </div>
  );
}
