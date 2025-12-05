'use client';

import { useState, useEffect } from 'react';

export default function KiroweenToggle() {
  const [kiroweenMode, setKiroweenMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('kiroween-mode');
    if (saved === 'true') {
      setKiroweenMode(true);
      document.body.classList.add('kiroween-mode');
    }
  }, []);

  const toggleMode = () => {
    const newMode = !kiroweenMode;
    setKiroweenMode(newMode);
    localStorage.setItem('kiroween-mode', String(newMode));
    
    if (newMode) {
      document.body.classList.add('kiroween-mode');
    } else {
      document.body.classList.remove('kiroween-mode');
    }
  };

  return (
    <button
      onClick={toggleMode}
      className={`
        fixed bottom-6 right-6 z-50 px-4 py-2 rounded-full
        transition-all duration-300 flex items-center gap-2
        ${kiroweenMode 
          ? 'bg-gradient-to-r from-orange-500 to-purple-600 shadow-lg shadow-orange-500/50' 
          : 'bg-gray-800 border border-gray-700'
        }
        hover:scale-105 active:scale-95
      `}
      title="Toggle Kiroween Mode"
    >
      <span className={`text-2xl ${kiroweenMode ? 'bat-icon' : ''}`}>
        {kiroweenMode ? '[BAT]' : '[K]'}
      </span>
      <span className="text-sm font-medium">
        {kiroweenMode ? 'Spooky Mode' : 'Normal Mode'}
      </span>
    </button>
  );
}
