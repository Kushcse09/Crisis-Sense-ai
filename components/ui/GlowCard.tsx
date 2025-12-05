"use client";

import { forwardRef, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  glowColor?: "pink" | "cyan" | "green" | "purple" | "none";
  hover?: boolean;
  children: ReactNode;
}

const GlowCard = forwardRef<HTMLDivElement, GlowCardProps>(
  ({ className, glowColor = "pink", hover = true, children, ...props }, ref) => {
    const glowStyles = {
      pink: "hover:shadow-neon-pink hover:border-neon-pink/50",
      cyan: "hover:shadow-neon-cyan hover:border-neon-cyan/50",
      green: "hover:shadow-neon-green hover:border-neon-green/50",
      purple: "hover:shadow-neon-purple hover:border-neon-purple/50",
      none: "",
    };

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        whileHover={hover ? { y: -5 } : undefined}
        className={cn(
          "glass-panel p-6 transition-all duration-300",
          "bg-card/60 backdrop-blur-xl border border-border/30 rounded-xl",
          hover && glowStyles[glowColor],
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlowCard.displayName = "GlowCard";

export { GlowCard };
