'use client';

import { useState } from 'react';

interface CheckInFormProps {
  onSubmit: (data: {
    mood: number;
    sleepHours: number;
    workHours: number;
    anxietyScore: number;
    socialActivity: number;
    notes: string;
  }) => void;
}

export default function CheckInForm({ onSubmit }: CheckInFormProps) {
  const [mood, setMood] = useState(5);
  const [sleepHours, setSleepHours] = useState(7);
  const [workHours, setWorkHours] = useState(8);
  const [anxietyScore, setAnxietyScore] = useState(5);
  const [socialActivity, setSocialActivity] = useState(5);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      mood,
      sleepHours,
      workHours,
      anxietyScore,
      socialActivity,
      notes,
    });
    setNotes('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-neon-pink">
            Mood (1-10): {mood}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={mood}
            onChange={(e) => setMood(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-pink"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-neon-blue">
            Sleep Hours: {sleepHours}h
          </label>
          <input
            type="range"
            min="0"
            max="12"
            step="0.5"
            value={sleepHours}
            onChange={(e) => setSleepHours(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-blue"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-neon-purple">
            Work Hours: {workHours}h
          </label>
          <input
            type="range"
            min="0"
            max="16"
            step="0.5"
            value={workHours}
            onChange={(e) => setWorkHours(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-purple"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-danger">
            Anxiety Level (1-10): {anxietyScore}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={anxietyScore}
            onChange={(e) => setAnxietyScore(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-danger"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-neon-green">
            Social Activity (1-10): {socialActivity}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={socialActivity}
            onChange={(e) => setSocialActivity(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-green"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How are you feeling today? Any specific concerns?"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-neon-pink text-white placeholder-gray-500"
            rows={4}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3 px-6 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg font-semibold text-white hover:opacity-90 transition-all hover:scale-105"
        style={{ boxShadow: '0 0 20px #ff008080' }}
      >
        Submit Check-In
      </button>
    </form>
  );
}
