"use client";

import { forwardRef, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "pink" | "cyan" | "green" | "purple" | "ghost";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  children: ReactNode;
}

const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  ({ className, variant = "pink", size = "md", glow = true, children, ...props }, ref) => {
    const variants = {
      pink: "bg-neon-pink text-primary-foreground hover:shadow-neon-pink",
      cyan: "bg-neon-cyan text-secondary-foreground hover:shadow-neon-cyan",
      green: "bg-neon-green text-accent-foreground hover:shadow-neon-green",
      purple: "bg-neon-purple text-primary-foreground hover:shadow-neon-purple",
      ghost: "bg-transparent border border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-300",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background",
          "disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          glow && "animate-glow-pulse",
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

NeonButton.displayName = "NeonButton";

export { NeonButton };
