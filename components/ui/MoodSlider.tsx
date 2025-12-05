"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Slider } from "./slider";

interface MoodSliderProps {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  showLabel?: boolean;
  className?: string;
}

const MoodSlider = ({
  label,
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  onChange,
  showLabel = true,
  className,
}: MoodSliderProps) => {
  const [value, setValue] = useState(defaultValue);

  const getMoodLabel = () => {
    if (value < 20) return "Very Low";
    if (value < 40) return "Low";
    if (value < 60) return "Moderate";
    if (value < 80) return "Good";
    return "Excellent";
  };

  const getColor = () => {
    if (value < 20) return "text-neon-pink";
    if (value < 40) return "text-neon-orange";
    if (value < 60) return "text-neon-purple";
    if (value < 80) return "text-neon-cyan";
    return "text-neon-green";
  };

  const handleChange = (newValue: number[]) => {
    setValue(newValue[0]);
    onChange?.(newValue[0]);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <div className="flex items-center gap-2">
          {showLabel && (
            <motion.span
              key={getMoodLabel()}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn("text-sm font-medium", getColor())}
            >
              {getMoodLabel()}
            </motion.span>
          )}
          <span className={cn("text-lg font-bold", getColor())}>{value}</span>
        </div>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={handleChange}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Low</span>
        <span>High</span>
      </div>
    </div>
  );
};

export { MoodSlider };
