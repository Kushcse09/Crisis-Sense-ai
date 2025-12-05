'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  TrendingUp, 
  Moon, 
  Clock, 
  Activity, 
  AlertTriangle,
  Sparkles,
  Target
} from "lucide-react";
import { CrisisLog, CrisisPrediction, SimulationResult } from '@/types';
import { loadLogs } from '@/data/storage';
import { predictCrisis } from '@/ai/crisisPredictor';
import { simulateWeek } from '@/ai/simulation';
import { GlowCard } from "@/components/ui/GlowCard";
import { StatsBar } from "@/components/ui/StatsBar";
import { HeatmapNew } from "@/components/ui/HeatmapNew";
import { TrendChartNew } from "@/components/ui/TrendChartNew";
import { CorrelationCard } from "@/components/ui/CorrelationCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { useRouter } from 'next/navigation';
import { mintSnapshot } from '@/blockchain/mintSnapshot';
import { saveSnapshot } from '@/data/storage';

// Mock data for demo
const weeklyMoodData = [
  { name: "Mon", value: 75 },
  { name: "Tue", value: 68 },
  { name: "Wed", value: 62 },
  { name: "Thu", value: 58 },
  { name: "Fri", value: 45 },
  { name: "Sat", value: 70 },
  { name: "Sun", value: 82 },
];

const stressVsSleepData = [
  { name: "Mon", value: 65, secondary: 7 },
  { name: "Tue", value: 70, secondary: 6.5 },
  { name: "Wed", value: 75, secondary: 5.5 },
  { name: "Thu", value: 80, secondary: 5 },
  { name: "Fri", value: 85, secondary: 4.5 },
  { name: "Sat", value: 50, secondary: 8 },
  { name: "Sun", value: 40, secondary: 9 },
];

const heatmapData = [
  [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8],
  [0.3, 0.4, 0.5, 0.6, 0.5, 0.6, 0.5],
  [0.4, 0.5, 0.6, 0.7, 0.6, 0.5, 0.4],
  [0.3, 0.4, 0.5, 0.6, 0.7, 0.6, 0.5],
  [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.6],
];

const heatmapLabels = {
  x: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  y: ["6AM", "10AM", "2PM", "6PM", "10PM"],
};

export default function Dashboard() {
  const [logs, setLogs] = useState<CrisisLog[]>([]);
  const [prediction, setPrediction] = useState<CrisisPrediction | null>(null);
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [minting, setMinting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadedLogs = loadLogs();
    setLogs(loadedLogs);
    
    if (loadedLogs.length > 0) {
      const pred = predictCrisis(loadedLogs);
      setPrediction(pred);
      
      const sim = simulateWeek(loadedLogs);
      setSimulation(sim);
    }
  }, []);

  const handleMintSnapshot = async () => {
    if (!prediction) return;
    
    setMinting(true);
    try {
      const snapshot = await mintSnapshot(
        prediction.crisisRisk,
        prediction.severity,
        prediction.explanation
      );
      saveSnapshot(snapshot);
      alert('Crisis snapshot minted successfully!');
      router.push('/history');
    } catch (error) {
      alert('Failed to mint snapshot');
    } finally {
      setMinting(false);
    }
  };

  const stats = [
    { icon: Brain, label: "Burnout Risk", value: prediction ? `${prediction.crisisRisk}%` : "32%", change: "-8%", positive: true },
    { icon: TrendingUp, label: "Mood Score", value: "72", change: "+12%", positive: true },
    { icon: Moon, label: "Avg. Sleep", value: "6.5h", change: "-0.5h", positive: false },
    { icon: Clock, label: "Work Hours", value: "48h", change: "+4h", positive: false },
  ];

  if (logs.length === 0) {
    return (
      <div className="min-h-screen bg-background pb-12">
        <div className="container mx-auto px-4 pt-8">
          <div className="text-center py-20">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-6xl mb-4"
            >
              --
            </motion.div>
            <h2 className="text-2xl font-bold mb-4 text-foreground">No Data Yet</h2>
            <p className="text-muted-foreground mb-8">Start logging your daily check-ins to see your crisis forecast</p>
            <NeonButton onClick={() => router.push('/log')} className="gap-2">
              <Sparkles className="w-5 h-5" />
              Create First Check-In
            </NeonButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="container mx-auto px-4 pt-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Welcome back, <span className="text-primary">User</span>
              </h1>
              <p className="text-muted-foreground">
                Here&apos;s your emotional wellness overview for this week.
              </p>
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-card/60 backdrop-blur border border-border/30"
            >
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-neon-cyan animate-pulse" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-neon-cyan blur-sm" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Current Risk Level</p>
                <p className="text-lg font-bold text-neon-cyan">
                  {prediction?.severity || 'Low-Moderate'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Live Prediction Chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-4 px-6 py-4 rounded-xl bg-gradient-to-r from-neon-pink/10 via-neon-purple/10 to-neon-cyan/10 border border-primary/30">
            <AlertTriangle className="w-5 h-5 text-neon-orange animate-bounce-subtle" />
            <div>
              <p className="text-sm text-muted-foreground">AI Prediction</p>
              <p className="text-xl font-bold text-foreground">
                Burnout Probability: <span className="text-neon-cyan">{prediction?.crisisRisk || 32}%</span>
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/20 text-neon-green text-sm">
              <Sparkles className="w-4 h-4" />
              On track
            </div>
            <NeonButton
              onClick={handleMintSnapshot}
              disabled={minting}
              variant="ghost"
              size="sm"
              className="ml-4"
            >
              {minting ? 'Minting...' : 'Mint Snapshot'}
            </NeonButton>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <StatsBar stats={stats} />
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Burnout Risk Heatmap */}
          <GlowCard glowColor="pink" className="col-span-1 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Burnout Risk Heatmap</h3>
                <p className="text-sm text-muted-foreground">Weekly risk patterns by time of day</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                <Activity className="w-4 h-4" />
                Live Data
              </div>
            </div>
            <HeatmapNew data={heatmapData} labels={heatmapLabels} />
          </GlowCard>

          {/* Mood Trend */}
          <GlowCard glowColor="cyan">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Mood Trend</h3>
                <p className="text-sm text-muted-foreground">Your emotional pattern this week</p>
              </div>
              <TrendingUp className="w-5 h-5 text-neon-cyan" />
            </div>
            <TrendChartNew data={weeklyMoodData} color="cyan" />
          </GlowCard>

          {/* Stress vs Sleep */}
          <GlowCard glowColor="purple">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Stress vs Sleep</h3>
                <p className="text-sm text-muted-foreground">Correlation analysis</p>
              </div>
              <Moon className="w-5 h-5 text-neon-purple" />
            </div>
            <TrendChartNew data={stressVsSleepData} color="pink" />
          </GlowCard>
        </div>

        {/* Correlation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <CorrelationCard
            title="Sleep & Mood"
            value={0.72}
            metric1={{ label: "Avg Sleep", value: "6.5h" }}
            metric2={{ label: "Avg Mood", value: "72%" }}
            trend="up"
          />
          <CorrelationCard
            title="Work & Stress"
            value={0.85}
            metric1={{ label: "Work Hours", value: "48h" }}
            metric2={{ label: "Stress Level", value: "65%" }}
            trend="down"
          />
          <CorrelationCard
            title="Exercise & Energy"
            value={0.58}
            metric1={{ label: "Activity", value: "3.2h" }}
            metric2={{ label: "Energy", value: "68%" }}
            trend="neutral"
          />
        </div>

        {/* Weekly Summary */}
        <GlowCard glowColor="green" className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-neon-green/10">
              <Target className="w-6 h-6 text-neon-green" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Weekly Emotional Summary</h3>
              <p className="text-sm text-muted-foreground">AI-generated insights</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">Peak Stress Day</span>
                <span className="font-semibold text-neon-pink">Friday</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">Best Mood Day</span>
                <span className="font-semibold text-neon-green">Sunday</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">Avg. Productivity</span>
                <span className="font-semibold text-neon-cyan">78%</span>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-neon-green/10 to-neon-cyan/10 border border-neon-green/20">
              <p className="text-sm text-muted-foreground mb-2">AI Recommendation</p>
              <p className="text-foreground">
                {prediction?.explanation || 
                  "Your stress levels peak on Friday afternoons. Consider scheduling lighter tasks or taking short breaks during this time. Your sleep pattern shows improvement on weekends - try maintaining a consistent sleep schedule throughout the week."}
              </p>
            </div>
          </div>
        </GlowCard>

        {/* Recommended Actions */}
        {prediction && prediction.recommendedActions.length > 0 && (
          <GlowCard glowColor="purple" className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">Recommended Actions</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {prediction.recommendedActions.map((action, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/30"
                >
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm text-neon-purple">*</span>
                  </div>
                  <p className="text-muted-foreground">{action}</p>
                </motion.div>
              ))}
            </div>
          </GlowCard>
        )}

        {/* Anomalies */}
        {simulation && simulation.anomalies.length > 0 && (
          <GlowCard glowColor="pink" className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-neon-pink">Detected Anomalies</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {simulation.anomalies.map((anomaly, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-4 rounded-lg bg-neon-pink/10 border border-neon-pink/30"
                >
                  <div className="w-8 h-8 rounded-full bg-neon-pink/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">!</span>
                  </div>
                  <div>
                    <p className="font-semibold text-neon-pink">{anomaly.type.replace('_', ' ').toUpperCase()}</p>
                    <p className="text-muted-foreground text-sm">{anomaly.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlowCard>
        )}
      </div>
    </div>
  );
}
