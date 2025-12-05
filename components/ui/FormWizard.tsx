"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { NeonButton } from "./NeonButton";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

interface Step {
  title: string;
  description?: string;
  content: ReactNode;
}

interface FormWizardProps {
  steps: Step[];
  onComplete: () => void;
  className?: string;
}

const FormWizard = ({ steps, onComplete, className }: FormWizardProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className={cn("space-y-8", className)}>
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <motion.div
              initial={false}
              animate={{
                scale: currentStep === index ? 1.1 : 1,
                backgroundColor:
                  index < currentStep
                    ? "hsl(var(--neon-green))"
                    : index === currentStep
                    ? "hsl(var(--primary))"
                    : "hsl(var(--muted))",
              }}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all",
                index <= currentStep ? "text-background" : "text-muted-foreground"
              )}
            >
              {index < currentStep ? (
                <Check className="w-5 h-5" />
              ) : (
                index + 1
              )}
            </motion.div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-12 h-0.5 mx-2 transition-all duration-300",
                  index < currentStep ? "bg-neon-green" : "bg-muted"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step title */}
      <div className="text-center">
        <motion.h3
          key={currentStep}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-semibold text-foreground"
        >
          {steps[currentStep].title}
        </motion.h3>
        {steps[currentStep].description && (
          <motion.p
            key={`desc-${currentStep}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-muted-foreground mt-2"
          >
            {steps[currentStep].description}
          </motion.p>
        )}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="min-h-[200px]"
        >
          {steps[currentStep].content}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between pt-4">
        <NeonButton
          variant="ghost"
          onClick={goBack}
          disabled={currentStep === 0}
          className="gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </NeonButton>
        <NeonButton onClick={goNext} className="gap-2">
          {currentStep === steps.length - 1 ? "Complete" : "Next"}
          {currentStep < steps.length - 1 && <ChevronRight className="w-4 h-4" />}
        </NeonButton>
      </div>
    </div>
  );
};

export { FormWizard };
