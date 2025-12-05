"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Brain,
  Clock,
  Heart,
  Moon,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Zap,
  Shield,
  Eye,
  Radio,
} from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { NeonButton } from "@/components/ui/NeonButton";

// Simulated real-time events
const generateEvent = () => {
  const types = [
    { type: "mood_check", icon: Heart, color: "neon-pink", label: "Mood Update" },
    { type: "sleep_alert", icon: Moon, color: "neon-purple", label: "Sleep Alert" },
    { type: "stress_spike", icon: Zap, color: "neon-orange", label: "Stress Spike" },
    { type: "ai_insight", icon: Brain, color: "neon-cyan", label: "AI Insight" },
    { type: "anomaly", icon: AlertTriangle, color: "neon-pink", label: "Anomaly Detected" },
    { type: "recovery", icon: Shield, color: "neon-green", label: "Recovery Signal" },
  ];
  
  const messages = {
    mood_check: [
      "Mood score updated: 7/10 (+2 from yesterday)",
      "Positive sentiment detected in daily reflection",
      "Mood trending upward over past 3 days",
    ],
    sleep_alert: [
      "Sleep duration below threshold: 5.5 hours",
      "Sleep quality improved: REM cycles normalized",
      "Irregular sleep pattern detected this week",
    ],
    stress_spike: [
      "Work hours exceeded 10h threshold",
      "Anxiety score elevated: 7/10",
      "Multiple stress indicators triggered",
    ],
    ai_insight: [
      "Pattern detected: Stress peaks on Fridays",
      "Correlation found: Sleep - Mood (r=0.82)",
      "Recommendation: Schedule break in 2 hours",
    ],
    anomaly: [
      "Unusual pattern: 3-day mood decline",
      "Behavioral shift detected in social activity",
      "Warning: Approaching burnout threshold",
    ],
    recovery: [
      "Stress levels normalizing",
      "Positive trend established over 5 days",
      "Wellness score improved by 15%",
    ],
  };
  
  const eventType = types[Math.floor(Math.random() * types.length)];
  const messageList = messages[eventType.type as keyof typeof messages];
  const message = messageList[Math.floor(Math.random() * messageList.length)];
  
  return {
    id: Date.now(),
    timestamp: new Date(),
    ...eventType,
    message,
    severity: Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low",
  };
};

// Real-time metrics
const initialMetrics = {
  burnoutRisk: 32,
  moodScore: 72,
  stressLevel: 45,
  sleepQuality: 68,
  socialIndex: 55,
  energyLevel: 61,
};

export default function MonitorPage() {
  const [events, setEvents] = useState<ReturnType<typeof generateEvent>[]>([]);
  const [metrics, setMetrics] = useState(initialMetrics);
  const [isLive, setIsLive] = useState(true);
  const [pulseActive, setPulseActive] = useState(true);

  // Simulate real-time events
  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      const newEvent = generateEvent();
      setEvents((prev) => [newEvent, ...prev].slice(0, 20));
      
      // Update metrics with small random changes
      setMetrics((prev) => ({
        burnoutRisk: Math.max(0, Math.min(100, prev.burnoutRisk + (Math.random() - 0.5) * 5)),
        moodScore: Math.max(0, Math.min(100, prev.moodScore + (Math.random() - 0.5) * 3)),
        stressLevel: Math.max(0, Math.min(100, prev.stressLevel + (Math.random() - 0.5) * 4)),
        sleepQuality: Math.max(0, Math.min(100, prev.sleepQuality + (Math.random() - 0.5) * 2)),
        socialIndex: Math.max(0, Math.min(100, prev.socialIndex + (Math.random() - 0.5) * 3)),
        energyLevel: Math.max(0, Math.min(100, prev.energyLevel + (Math.random() - 0.5) * 4)),
      }));
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isLive]);

  // Pulse animation
  useEffect(() => {
    const pulse = setInterval(() => {
      setPulseActive((prev) => !prev);
    }, 1000);
    return () => clearInterval(pulse);
  }, []);

  const getMetricColor = (value: number, inverse = false) => {
    const effectiveValue = inverse ? 100 - value : value;
    if (effectiveValue >= 70) return "text-neon-green";
    if (effectiveValue >= 40) return "text-neon-cyan";
    return "text-neon-pink";
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "border-neon-pink bg-neon-pink/10";
      case "medium": return "border-neon-orange bg-neon-orange/10";
      default: return "border-neon-cyan bg-neon-cyan/10";
    }
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 cyber-grid opacity-20 pointer-events-none" />
      
      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-cyan rounded-full"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: typeof window !== 'undefined' ? window.innerHeight : 800
            }}
            animate={{
              y: -100,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 pt-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="relative">
                <Activity className="w-8 h-8 text-primary" />
                {isLive && (
                  <motion.div
                    animate={{ scale: pulseActive ? 1.5 : 1, opacity: pulseActive ? 0 : 1 }}
                    className="absolute inset-0 w-8 h-8 bg-primary rounded-full"
                  />
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Crisis <span className="text-primary">Monitor</span>
              </h1>
              {isLive && (
                <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/20 text-neon-green text-sm">
                  <Radio className="w-3 h-3 animate-pulse" />
                  LIVE
                </span>
              )}
            </div>
            <p className="text-muted-foreground">
              Real-time AI-powered wellness monitoring and incident detection
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <NeonButton
              variant={isLive ? "pink" : "ghost"}
              onClick={() => setIsLive(!isLive)}
              className="gap-2"
            >
              <Eye className="w-4 h-4" />
              {isLive ? "Pause" : "Resume"}
            </NeonButton>
          </div>
        </motion.div>

        {/* Main Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: "Burnout Risk", value: metrics.burnoutRisk, icon: AlertTriangle, inverse: true },
            { label: "Mood Score", value: metrics.moodScore, icon: Heart, inverse: false },
            { label: "Stress Level", value: metrics.stressLevel, icon: Zap, inverse: true },
            { label: "Sleep Quality", value: metrics.sleepQuality, icon: Moon, inverse: false },
            { label: "Social Index", value: metrics.socialIndex, icon: Activity, inverse: false },
            { label: "Energy Level", value: metrics.energyLevel, icon: Sparkles, inverse: false },
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-4 rounded-xl border border-border/30"
            >
              <div className="flex items-center gap-2 mb-2">
                <metric.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{metric.label}</span>
              </div>
              <motion.div
                key={metric.value}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className={`text-2xl font-bold ${getMetricColor(metric.value, metric.inverse)}`}
              >
                {Math.round(metric.value)}%
              </motion.div>
              <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${metric.inverse ? 
                    (metric.value > 60 ? 'bg-neon-pink' : metric.value > 30 ? 'bg-neon-orange' : 'bg-neon-green') :
                    (metric.value > 60 ? 'bg-neon-green' : metric.value > 30 ? 'bg-neon-cyan' : 'bg-neon-pink')
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Event Timeline */}
          <div className="lg:col-span-2">
            <GlowCard glowColor="cyan" hover={false}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-neon-cyan" />
                  <h2 className="text-xl font-semibold text-foreground">Incident Timeline</h2>
                </div>
                <span className="text-sm text-muted-foreground">
                  {events.length} events
                </span>
              </div>
              
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                <AnimatePresence mode="popLayout">
                  {events.map((event) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -20, height: 0 }}
                      animate={{ opacity: 1, x: 0, height: "auto" }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      className={`flex items-start gap-4 p-4 rounded-lg border ${getSeverityColor(event.severity)}`}
                    >
                      <div className={`p-2 rounded-lg bg-${event.color}/20`}>
                        <event.icon className={`w-4 h-4 text-${event.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-medium text-foreground">{event.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {event.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{event.message}</p>
                      </div>
                      {event.severity === "high" && (
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-neon-pink"
                        />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {events.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Waiting for events...</p>
                  </div>
                )}
              </div>
            </GlowCard>
          </div>

          {/* AI Analysis Panel */}
          <div className="space-y-6">
            {/* Current Status */}
            <GlowCard glowColor={metrics.burnoutRisk > 60 ? "pink" : metrics.burnoutRisk > 30 ? "cyan" : "green"}>
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">AI Status</h3>
              </div>
              
              <div className="text-center py-4">
                <motion.div
                  animate={{ 
                    scale: metrics.burnoutRisk > 60 ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`text-5xl font-bold mb-2 ${getMetricColor(metrics.burnoutRisk, true)}`}
                >
                  {Math.round(metrics.burnoutRisk)}%
                </motion.div>
                <p className="text-muted-foreground">Burnout Risk</p>
              </div>
              
              <div className="flex items-center justify-center gap-2 mt-4">
                {metrics.burnoutRisk > 60 ? (
                  <>
                    <TrendingUp className="w-4 h-4 text-neon-pink" />
                    <span className="text-neon-pink text-sm">Elevated Risk</span>
                  </>
                ) : metrics.burnoutRisk > 30 ? (
                  <>
                    <Activity className="w-4 h-4 text-neon-cyan" />
                    <span className="text-neon-cyan text-sm">Moderate</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-4 h-4 text-neon-green" />
                    <span className="text-neon-green text-sm">Healthy</span>
                  </>
                )}
              </div>
            </GlowCard>

            {/* Quick Insights */}
            <GlowCard glowColor="purple">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-neon-purple" />
                <h3 className="font-semibold text-foreground">Quick Insights</h3>
              </div>
              
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-neon-cyan font-medium">Pattern:</span> Stress peaks detected on weekday afternoons
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-neon-green font-medium">Positive:</span> Sleep quality improving over past week
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-neon-orange font-medium">Action:</span> Consider a 10-minute break now
                  </p>
                </div>
              </div>
            </GlowCard>

            {/* System Status */}
            <GlowCard glowColor="green">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-neon-green" />
                <h3 className="font-semibold text-foreground">System Status</h3>
              </div>
              
              <div className="space-y-2">
                {[
                  { label: "AI Engine", status: "Active" },
                  { label: "Anomaly Detection", status: "Running" },
                  { label: "Data Sync", status: "Real-time" },
                  { label: "MCP Server", status: "Connected" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="flex items-center gap-2 text-neon-green">
                      <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </div>
  );
}
