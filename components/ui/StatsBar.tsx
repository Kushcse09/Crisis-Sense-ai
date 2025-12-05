"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatItem {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
}

interface StatsBarProps {
  stats: StatItem[];
  className?: string;
}

const StatsBar = ({ stats, className }: StatsBarProps) => {
  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-4", className)}>
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-panel p-4 rounded-xl border border-border/30 bg-card/60 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <stat.icon className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
            {stat.change && (
              <span
                className={cn(
                  "text-xs font-medium",
                  stat.positive ? "text-neon-green" : "text-neon-pink"
                )}
              >
                {stat.change}
              </span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export { StatsBar };
