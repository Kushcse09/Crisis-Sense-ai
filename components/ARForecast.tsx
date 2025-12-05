'use client';

import { useEffect, useRef, useState } from 'react';

interface ARForecastProps {
  forecast: number[];
  enableSound?: boolean;
}

export default function ARForecast({ forecast, enableSound = false }: ARForecastProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    if (!sceneRef.current) return;

    const scene = sceneRef.current;
    scene.innerHTML = '';

    // Create floating particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 10}s`;
      particle.style.animationDuration = `${8 + Math.random() * 4}s`;
      scene.appendChild(particle);
    }

    // Create AR spheres
    forecast.forEach((risk, index) => {
      const sphere = document.createElement('div');
      const isDanger = risk >= 80;
      sphere.className = `ar-sphere ${isDanger ? 'danger-glow' : ''}`;
      
      // Kiroween color scheme
      const color = risk >= 80 ? '#ff6b35' : risk >= 60 ? '#ff3366' : risk >= 40 ? '#ffaa00' : '#8b5cf6';
      const size = 40 + (risk / 100) * 60;
      const x = (index - 3) * 120;
      const y = Math.sin(index * 0.5) * 30;
      
      sphere.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 30%, ${color}dd, ${color}44);
        box-shadow: 0 0 30px ${color}, inset 0 0 20px ${color}88;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%) translate(${x}px, ${y}px);
        animation: float 3s ease-in-out infinite;
        animation-delay: ${index * 0.2}s;
        transition: all 0.5s ease;
        cursor: pointer;
      `;
      
      // Add risk percentage
      const riskLabel = document.createElement('div');
      riskLabel.textContent = `${Math.round(risk)}%`;
      riskLabel.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 14px;
        color: white;
        font-weight: bold;
        text-shadow: 0 0 10px rgba(0,0,0,0.8);
      `;
      
      const label = document.createElement('div');
      label.textContent = `Day ${index + 1}`;
      label.style.cssText = `
        position: absolute;
        bottom: -30px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 12px;
        color: ${color};
        font-weight: bold;
        text-shadow: 0 0 5px ${color};
      `;
      
      // Hover effect
      sphere.addEventListener('mouseenter', () => {
        sphere.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1.2)`;
        sphere.style.filter = `drop-shadow(0 0 40px ${color}) brightness(1.3)`;
      });
      
      sphere.addEventListener('mouseleave', () => {
        sphere.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1)`;
        sphere.style.filter = isDanger ? `drop-shadow(0 0 20px ${color})` : 'none';
      });
      
      sphere.appendChild(riskLabel);
      sphere.appendChild(label);
      scene.appendChild(sphere);
    });

    // Play ambient sound for high risk
    const maxRisk = Math.max(...forecast);
    if (enableSound && soundEnabled && maxRisk >= 80 && audioRef.current) {
      audioRef.current.volume = 0.1;
      audioRef.current.play().catch(() => {
        // Autoplay blocked, user needs to interact first
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [forecast, enableSound, soundEnabled]);

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  return (
    <div className="relative w-full h-96 bg-gray-900/50 rounded-lg border border-orange-500/30 overflow-hidden">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-lg font-semibold text-orange-500 glow-orange flex items-center gap-2">
          <span>[K]</span>
          AR Mood Forecast
        </h3>
        <p className="text-xs text-gray-400">Sphere size = predicted stress</p>
      </div>
      
      {enableSound && (
        <button
          onClick={toggleSound}
          className="absolute top-4 right-4 z-10 px-3 py-1 bg-gray-800/80 border border-purple-500/30 rounded-lg text-sm hover:bg-gray-700 transition-colors"
        >
          {soundEnabled ? '[ON]' : '[OFF]'} Sound
        </button>
      )}
      
      <div ref={sceneRef} className="relative w-full h-full flex items-center justify-center">
        {/* AR spheres and particles will be rendered here */}
      </div>
      
      {/* Hidden audio element for ambient sound */}
      <audio ref={audioRef} loop>
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8bllHAU2jdXvzn0pBSh+zPDajzsKElyx6OyrWBQLSKDf8sFuIwUrgc7y2Yk2CBhkuezooVARDEyl4fG5ZRwFNo3V7859KQUofszw2o87ChJcsejtq1gVC0ig3/LBbiMFK4HO8tmJNggYZLns6KFQEQxMpeHxuWUcBTaN1e/OfSkFKH7M8NqPOwoSXLHo7atYFQtIoN/ywW4jBSuBzvLZiTYIGGS57OihUBEMTKXh8bllHAU2jdXvzn0pBSh+zPDajzsKElyx6O2rWBULSKDf8sFuIwUrgc7y2Yk2CBhkuezooVARDEyl4fG5ZRwFNo3V7859KQUofszw2o87ChJcsejtq1gVC0ig3/LBbiMFK4HO8tmJNggYZLns6KFQEQxMpeHxuWUcBTaN1e/OfSkFKH7M8NqPOwoSXLHo7atYFQtIoN/ywW4jBSuBzvLZiTYIGGS57OihUBEMTKXh8bllHAU2jdXvzn0pBSh+zPDajzsKElyx6O2rWBULSKDf8sFuIwUrgc7y2Yk2CBhkuezooVARDEyl4fG5ZRwFNo3V7859KQUofszw2o87ChJcsejtq1gVC0ig3/LBbiMFK4HO8tmJNggYZLns6KFQEQxMpeHxuWUcBTaN1e/OfSkFKH7M8NqPOwoSXLHo7atYFQtIoN/ywW4jBSuBzvLZiTYIGGS57OihUBEMTKXh8bllHAU2jdXvzn0pBSh+zPDajzsKElyx6O2rWBULSKDf8sFuIwUrgc7y2Yk2CBhkuezooVARDEyl4fG5ZRwFNo3V7859KQUofszw2o87ChJcsejtq1gVC0ig3/LBbiMFK4HO8tmJNggYZLns6KFQEQxMpeHxuWUcBTaN1e/OfSkFKH7M8NqPOwoSXLHo7atYFQtIoN/ywW4jBQ==" type="audio/wav" />
      </audio>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
