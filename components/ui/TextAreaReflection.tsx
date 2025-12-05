"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Textarea } from "./textarea";
import { Sparkles } from "lucide-react";

interface TextAreaReflectionProps {
  placeholder?: string;
  label?: string;
  maxLength?: number;
  onChange?: (value: string) => void;
  className?: string;
}

const TextAreaReflection = ({
  placeholder = "How are you feeling today?",
  label = "Daily Reflection",
  maxLength = 500,
  onChange,
  className,
}: TextAreaReflectionProps) => {
  const [text, setText] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    if (newText.length <= maxLength) {
      setText(newText);
      onChange?.(newText);
    }
  };

  const getSentimentHint = () => {
    const lowercaseText = text.toLowerCase();
    if (lowercaseText.includes("tired") || lowercaseText.includes("exhausted") || lowercaseText.includes("stressed")) {
      return { text: "Detecting stress signals...", color: "text-neon-pink" };
    }
    if (lowercaseText.includes("happy") || lowercaseText.includes("great") || lowercaseText.includes("good")) {
      return { text: "Positive vibes detected!", color: "text-neon-green" };
    }
    if (text.length > 20) {
      return { text: "AI analyzing your mood...", color: "text-neon-cyan" };
    }
    return null;
  };

  const sentiment = getSentimentHint();

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <span className="text-xs text-muted-foreground">
          {text.length}/{maxLength}
        </span>
      </div>
      <div className="relative">
        <Textarea
          value={text}
          onChange={handleChange}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            "min-h-[150px] bg-card/60 backdrop-blur border-border/30 resize-none",
            "focus:border-primary/50 focus:ring-2 focus:ring-primary/20",
            "transition-all duration-300",
            isFocused && "shadow-neon-pink/20"
          )}
        />
        {isFocused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-2 right-2"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </motion.div>
        )}
      </div>
      {sentiment && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("text-xs flex items-center gap-2", sentiment.color)}
        >
          <span className="inline-block w-2 h-2 rounded-full bg-current animate-pulse" />
          {sentiment.text}
        </motion.p>
      )}
    </div>
  );
};

export { TextAreaReflection };
