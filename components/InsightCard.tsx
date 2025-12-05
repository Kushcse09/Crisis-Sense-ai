'use client';

interface InsightCardProps {
  title: string;
  description: string;
  icon?: string;
  color?: string;
}

export default function InsightCard({ title, description, icon = '*', color = '#00ffff' }: InsightCardProps) {
  return (
    <div 
      className="p-4 rounded-lg border transition-all hover:scale-105 cursor-pointer"
      style={{ 
        borderColor: `${color}40`,
        backgroundColor: `${color}10`,
      }}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <h4 className="font-semibold mb-1" style={{ color }}>{title}</h4>
          <p className="text-sm text-gray-300">{description}</p>
        </div>
      </div>
    </div>
  );
}
