"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CorrelationCardProps {
  title: string;
  value: number;
  metric1: { label: string; value: string };
  metric2: { label: string; value: string };
  trend: "up" | "down" | "neutral";
  className?: string;
}

const CorrelationCard = ({
  title,
  value,
  metric1,
  metric2,
  trend,
  className,
}: CorrelationCardProps) => {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-neon-green" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-neon-pink" />;
      default:
        return <Minus className="w-4 h-4 text-neon-cyan" />;
    }
  };

  const getCorrelationColor = () => {
    const absValue = Math.abs(value);
    if (absValue > 0.7) return "text-neon-pink glow-text-pink";
    if (absValue > 0.4) return "text-neon-purple";
    return "text-neon-cyan";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={cn(
        "glass-panel p-5 rounded-xl border border-border/30 bg-card/60 backdrop-blur-xl",
        "hover:border-primary/30 transition-all duration-300",
        className
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
        {getTrendIcon()}
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <span className={cn("text-3xl font-bold", getCorrelationColor())}>
          {value > 0 ? "+" : ""}{value.toFixed(2)}
        </span>
        <span className="text-xs text-muted-foreground">correlation</span>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/30">
        <div>
          <p className="text-xs text-muted-foreground mb-1">{metric1.label}</p>
          <p className="text-sm font-semibold text-foreground">{metric1.value}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">{metric2.label}</p>
          <p className="text-sm font-semibold text-foreground">{metric2.value}</p>
        </div>
      </div>
    </motion.div>
  );
};

export { CorrelationCard };
