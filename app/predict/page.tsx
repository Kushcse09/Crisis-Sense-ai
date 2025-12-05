"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, 
  Moon, 
  Monitor, 
  Briefcase, 
  Users, 
  MessageSquare,
  Sparkles,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  RefreshCw
} from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { FormWizard } from "@/components/ui/FormWizard";
import { MoodSlider } from "@/components/ui/MoodSlider";
import { TextAreaReflection } from "@/components/ui/TextAreaReflection";
import { NeonButton } from "@/components/ui/NeonButton";
import { Slider } from "@/components/ui/slider";

interface PredictionResult {
  moodScore: number;
  stressLevel: number;
  burnoutRisk: number;
  tips: string[];
}

export default function PredictPage() {
  const [showResults, setShowResults] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    mood: 50,
    sleep: 7,
    screenTime: 6,
    workHours: 8,
    socialActivity: 50,
    reflection: "",
  });

  const [results, setResults] = useState<PredictionResult | null>(null);

  const handleComplete = async () => {
    setIsAnalyzing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const moodScore = Math.round((formData.mood + (formData.sleep * 5) + (100 - formData.screenTime * 5)) / 3);
    const stressLevel = Math.round((100 - formData.mood + formData.workHours * 5 + (100 - formData.socialActivity)) / 3);
    const burnoutRisk = Math.round((stressLevel + (100 - moodScore)) / 2 * 0.8);

    setResults({
      moodScore: Math.min(100, Math.max(0, moodScore)),
      stressLevel: Math.min(100, Math.max(0, stressLevel)),
      burnoutRisk: Math.min(100, Math.max(0, burnoutRisk)),
      tips: [
        burnoutRisk > 60 ? "Consider taking a mental health day soon" : "Maintain your current wellness routine",
        formData.sleep < 7 ? "Try to get at least 7-8 hours of sleep" : "Great job maintaining healthy sleep!",
        formData.screenTime > 8 ? "Schedule regular screen breaks every hour" : "Your screen time is well managed",
        formData.socialActivity < 40 ? "Plan some social activities this week" : "Social connections are keeping you balanced",
      ],
    });
    setIsAnalyzing(false);
    setShowResults(true);
  };

  const handleReset = () => {
    setShowResults(false);
    setResults(null);
    setFormData({
      mood: 50,
      sleep: 7,
      screenTime: 6,
      workHours: 8,
      socialActivity: 50,
      reflection: "",
    });
  };

  const getScoreColor = (score: number, inverse: boolean = false) => {
    const effectiveScore = inverse ? 100 - score : score;
    if (effectiveScore >= 70) return "text-neon-green";
    if (effectiveScore >= 40) return "text-neon-cyan";
    return "text-neon-pink";
  };

  const getScoreLabel = (score: number, inverse: boolean = false) => {
    const effectiveScore = inverse ? 100 - score : score;
    if (effectiveScore >= 70) return "Good";
    if (effectiveScore >= 40) return "Fair";
    return "Low";
  };

  const steps = [
    {
      title: "How are you feeling?",
      description: "Rate your current emotional state",
      content: (
        <div className="space-y-8">
          <MoodSlider
            label="Current Mood"
            defaultValue={formData.mood}
            onChange={(value) => setFormData({ ...formData, mood: value })}
          />
        </div>
      ),
    },
    {
      title: "Sleep & Screen Time",
      description: "Tell us about your rest and device usage",
      content: (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-neon-purple" />
                <span className="text-foreground font-medium">Hours of Sleep</span>
              </div>
              <span className="text-xl font-bold text-neon-purple">{formData.sleep}h</span>
            </div>
            <Slider
              value={[formData.sleep]}
              min={0}
              max={12}
              step={0.5}
              onValueChange={(value) => setFormData({ ...formData, sleep: value[0] })}
            />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Monitor className="w-5 h-5 text-neon-cyan" />
                <span className="text-foreground font-medium">Screen Time</span>
              </div>
              <span className="text-xl font-bold text-neon-cyan">{formData.screenTime}h</span>
            </div>
            <Slider
              value={[formData.screenTime]}
              min={0}
              max={16}
              step={0.5}
              onValueChange={(value) => setFormData({ ...formData, screenTime: value[0] })}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Work & Social Life",
      description: "Balance between work and personal connections",
      content: (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-neon-orange" />
                <span className="text-foreground font-medium">Work Hours Today</span>
              </div>
              <span className="text-xl font-bold text-neon-orange">{formData.workHours}h</span>
            </div>
            <Slider
              value={[formData.workHours]}
              min={0}
              max={16}
              step={0.5}
              onValueChange={(value) => setFormData({ ...formData, workHours: value[0] })}
            />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-neon-green" />
                <span className="text-foreground font-medium">Social Activity Level</span>
              </div>
              <span className="text-xl font-bold text-neon-green">{formData.socialActivity}%</span>
            </div>
            <Slider
              value={[formData.socialActivity]}
              min={0}
              max={100}
              step={1}
              onValueChange={(value) => setFormData({ ...formData, socialActivity: value[0] })}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Daily Reflection",
      description: "Share your thoughts and feelings",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm">AI will analyze your sentiment</span>
          </div>
          <TextAreaReflection
            label="How was your day?"
            placeholder="Describe how you're feeling, any challenges you faced, or moments of joy..."
            onChange={(value) => setFormData({ ...formData, reflection: value })}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="container mx-auto px-4 max-w-3xl pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">AI-Powered Prediction</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Burnout <span className="text-primary">Risk Analysis</span>
          </h1>
          <p className="text-muted-foreground">
            Answer a few questions and let our AI predict your burnout risk
          </p>
        </motion.div>

        {/* Analyzing State */}
        <AnimatePresence mode="wait">
          {isAnalyzing && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full border-4 border-primary/20 border-t-primary mb-8"
              />
              <h3 className="text-2xl font-bold text-foreground mb-2">Analyzing Your Data</h3>
              <p className="text-muted-foreground">Our AI is processing your responses...</p>
              <div className="flex items-center gap-2 mt-4">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                    className="w-3 h-3 rounded-full bg-primary"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Results */}
          {showResults && results && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Score Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <GlowCard glowColor="cyan" className="text-center">
                  <div className={`text-lg font-medium mb-2 ${getScoreColor(results.moodScore)}`}>{getScoreLabel(results.moodScore)}</div>
                  <h4 className="text-sm text-muted-foreground mb-1">Mood Score</h4>
                  <p className={`text-4xl font-bold ${getScoreColor(results.moodScore)}`}>
                    {results.moodScore}%
                  </p>
                </GlowCard>
                <GlowCard glowColor="purple" className="text-center">
                  <div className={`text-lg font-medium mb-2 ${getScoreColor(results.stressLevel, true)}`}>{getScoreLabel(results.stressLevel, true)}</div>
                  <h4 className="text-sm text-muted-foreground mb-1">Stress Level</h4>
                  <p className={`text-4xl font-bold ${getScoreColor(results.stressLevel, true)}`}>
                    {results.stressLevel}%
                  </p>
                </GlowCard>
                <GlowCard glowColor="pink" className="text-center">
                  <div className={`text-lg font-medium mb-2 ${getScoreColor(results.burnoutRisk, true)}`}>{getScoreLabel(results.burnoutRisk, true)}</div>
                  <h4 className="text-sm text-muted-foreground mb-1">Burnout Risk</h4>
                  <p className={`text-4xl font-bold ${getScoreColor(results.burnoutRisk, true)}`}>
                    {results.burnoutRisk}%
                  </p>
                </GlowCard>
              </div>

              {/* Risk Indicator */}
              <GlowCard glowColor={results.burnoutRisk > 60 ? "pink" : results.burnoutRisk > 30 ? "cyan" : "green"}>
                <div className="flex items-center gap-4">
                  {results.burnoutRisk > 60 ? (
                    <AlertTriangle className="w-12 h-12 text-neon-pink" />
                  ) : results.burnoutRisk > 30 ? (
                    <TrendingDown className="w-12 h-12 text-neon-cyan" />
                  ) : (
                    <CheckCircle className="w-12 h-12 text-neon-green" />
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {results.burnoutRisk > 60
                        ? "High Risk Detected"
                        : results.burnoutRisk > 30
                        ? "Moderate Risk"
                        : "Low Risk - Great Job!"}
                    </h3>
                    <p className="text-muted-foreground">
                      {results.burnoutRisk > 60
                        ? "Consider taking immediate action to reduce stress"
                        : results.burnoutRisk > 30
                        ? "Keep monitoring and maintain healthy habits"
                        : "You're doing well! Keep up the good work"}
                    </p>
                  </div>
                </div>
              </GlowCard>

              {/* AI Tips */}
              <GlowCard glowColor="green">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-neon-green" />
                  <h3 className="text-lg font-semibold text-foreground">AI Suggested Tips</h3>
                </div>
                <ul className="space-y-3">
                  {results.tips.map((tip, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-neon-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-neon-green">{index + 1}</span>
                      </div>
                      <p className="text-muted-foreground">{tip}</p>
                    </motion.li>
                  ))}
                </ul>
              </GlowCard>

              {/* Action Button */}
              <div className="flex justify-center">
                <NeonButton onClick={handleReset} className="gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Start New Prediction
                </NeonButton>
              </div>
            </motion.div>
          )}

          {/* Form Wizard */}
          {!showResults && !isAnalyzing && (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GlowCard glowColor="pink" hover={false}>
                <FormWizard steps={steps} onComplete={handleComplete} />
              </GlowCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
