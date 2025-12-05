"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeatmapNewProps {
  data: number[][];
  labels?: { x: string[]; y: string[] };
  className?: string;
}

const HeatmapNew = ({ data, labels, className }: HeatmapNewProps) => {
  const getColor = (value: number) => {
    if (value < 0.2) return "bg-neon-green/60";
    if (value < 0.4) return "bg-neon-cyan/60";
    if (value < 0.6) return "bg-neon-purple/60";
    if (value < 0.8) return "bg-neon-orange/60";
    return "bg-neon-pink/60";
  };

  return (
    <div className={cn("space-y-2", className)}>
      {labels?.y && (
        <div className="flex items-center gap-2 mb-2">
          <div className="w-16" />
          {labels.x?.map((label, i) => (
            <div key={i} className="flex-1 text-xs text-muted-foreground text-center">
              {label}
            </div>
          ))}
        </div>
      )}
      {data.map((row, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-2">
          {labels?.y && (
            <div className="w-16 text-xs text-muted-foreground text-right pr-2">
              {labels.y[rowIndex]}
            </div>
          )}
          {row.map((value, colIndex) => (
            <motion.div
              key={colIndex}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: (rowIndex * row.length + colIndex) * 0.02 }}
              className={cn(
                "flex-1 aspect-square rounded-md transition-all duration-300 cursor-pointer",
                getColor(value),
                "hover:scale-110"
              )}
              title={`Risk: ${Math.round(value * 100)}%`}
            />
          ))}
        </div>
      ))}
      <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-neon-green/60" />
          <span>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-neon-cyan/60" />
          <span>Mild</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-neon-purple/60" />
          <span>Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-neon-pink/60" />
          <span>High</span>
        </div>
      </div>
    </div>
  );
};

export { HeatmapNew };
