"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle } from "lucide-react";

interface TimelineItemProps {
  title: string;
  description: string;
  date: string;
  mood?: "great" | "good" | "neutral" | "bad" | "terrible";
  isLast?: boolean;
  className?: string;
}

const TimelineItem = ({
  title,
  description,
  date,
  mood = "neutral",
  isLast = false,
  className,
}: TimelineItemProps) => {
  const moodStyles = {
    great: { color: "bg-neon-green", icon: CheckCircle, iconColor: "text-neon-green" },
    good: { color: "bg-neon-cyan", icon: TrendingUp, iconColor: "text-neon-cyan" },
    neutral: { color: "bg-neon-purple", icon: Minus, iconColor: "text-neon-purple" },
    bad: { color: "bg-neon-orange", icon: TrendingDown, iconColor: "text-neon-orange" },
    terrible: { color: "bg-neon-pink", icon: AlertTriangle, iconColor: "text-neon-pink" },
  };

  const styles = moodStyles[mood];
  const IconComponent = styles.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={cn("flex gap-4", className)}
    >
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className={cn("w-4 h-4 rounded-full flex-shrink-0", styles.color)}
        />
        {!isLast && (
          <div className="w-0.5 h-full bg-gradient-to-b from-border to-transparent min-h-[60px]" />
        )}
      </div>

      {/* Content */}
      <div className="pb-8 flex-1">
        <div className="glass-panel p-4 rounded-xl border border-border/30 bg-card/60 backdrop-blur-xl hover:border-primary/30 transition-all duration-300">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <IconComponent className={cn("w-5 h-5", styles.iconColor)} />
              <h4 className="font-semibold text-foreground">{title}</h4>
            </div>
            <span className="text-xs text-muted-foreground">{date}</span>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export { TimelineItem };
