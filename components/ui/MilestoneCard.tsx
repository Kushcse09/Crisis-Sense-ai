"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Award, Lock, Sparkles } from "lucide-react";

interface MilestoneCardProps {
  title: string;
  description: string;
  date?: string;
  unlocked?: boolean;
  rarity?: "common" | "rare" | "epic" | "legendary";
  icon?: React.ReactNode;
  className?: string;
}

const MilestoneCard = ({
  title,
  description,
  date,
  unlocked = false,
  rarity = "common",
  icon,
  className,
}: MilestoneCardProps) => {
  const rarityStyles = {
    common: {
      border: "border-neon-cyan/30 hover:border-neon-cyan/60",
      glow: "hover:shadow-neon-cyan",
      badge: "bg-neon-cyan/20 text-neon-cyan",
      icon: "text-neon-cyan",
    },
    rare: {
      border: "border-neon-purple/30 hover:border-neon-purple/60",
      glow: "hover:shadow-neon-purple",
      badge: "bg-neon-purple/20 text-neon-purple",
      icon: "text-neon-purple",
    },
    epic: {
      border: "border-neon-pink/30 hover:border-neon-pink/60",
      glow: "hover:shadow-neon-pink",
      badge: "bg-neon-pink/20 text-neon-pink",
      icon: "text-neon-pink",
    },
    legendary: {
      border: "border-neon-orange/30 hover:border-neon-orange/60",
      glow: "hover:shadow-[0_0_20px_hsl(25_100%_55%/0.5)]",
      badge: "bg-neon-orange/20 text-neon-orange",
      icon: "text-neon-orange",
    },
  };

  const styles = rarityStyles[rarity];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={unlocked ? { y: -5 } : undefined}
      className={cn(
        "relative glass-panel p-6 rounded-xl border bg-card/60 backdrop-blur-xl transition-all duration-300",
        unlocked ? styles.border : "border-border/20",
        unlocked && styles.glow,
        !unlocked && "opacity-60 grayscale",
        className
      )}
    >
      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 rounded-xl backdrop-blur-sm z-10">
          <Lock className="w-8 h-8 text-muted-foreground" />
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-lg bg-muted/50", unlocked && styles.icon)}>
          {icon || <Award className="w-6 h-6" />}
        </div>
        <span className={cn("px-2 py-1 rounded-full text-xs font-medium capitalize", styles.badge)}>
          {rarity}
        </span>
      </div>

      <h4 className="text-lg font-semibold text-foreground mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      {date && unlocked && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="w-3 h-3" />
          <span>Earned on {date}</span>
        </div>
      )}

      {unlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="absolute -top-2 -right-2"
        >
          <div className="w-6 h-6 rounded-full bg-neon-green flex items-center justify-center">
            <span className="text-xs text-background font-bold">OK</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export { MilestoneCard };
