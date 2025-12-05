'use client';

import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { History as HistoryIcon, TrendingUp, Award, Flame, Calendar } from "lucide-react";
import { BlockchainSnapshot } from '@/types';
import { loadSnapshots } from '@/data/storage';
import { GlowCard } from "@/components/ui/GlowCard";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { TrendChartNew } from "@/components/ui/TrendChartNew";
import { NeonButton } from "@/components/ui/NeonButton";
import { useRouter } from 'next/navigation';

const weeklyTrendData = [
  { name: "W1", value: 45 },
  { name: "W2", value: 52 },
  { name: "W3", value: 68 },
  { name: "W4", value: 75 },
  { name: "W5", value: 72 },
  { name: "W6", value: 80 },
];

const historyData = [
  {
    title: "Stress Peak Detected",
    description: "High stress levels recorded after deadline week. Sleep dropped to 5 hours average.",
    date: "Dec 1, 2024",
    mood: "terrible" as const,
  },
  {
    title: "Recovery Period",
    description: "Started implementing mindfulness practices. Mood improved gradually.",
    date: "Nov 28, 2024",
    mood: "bad" as const,
  },
  {
    title: "Balanced Day",
    description: "Maintained 8 hours of sleep, regular exercise, and social connection.",
    date: "Nov 25, 2024",
    mood: "neutral" as const,
  },
  {
    title: "Productivity Boost",
    description: "Completed major project with low stress. Work-life balance maintained.",
    date: "Nov 20, 2024",
    mood: "good" as const,
  },
  {
    title: "Breakthrough Achievement",
    description: "First week with consistently low burnout risk. Earned 'Calm Champion' badge!",
    date: "Nov 15, 2024",
    mood: "great" as const,
  },
];

const streakBadges = [
  { icon: Flame, label: "Current Streak", value: "12 days", color: "neon-orange" },
  { icon: Award, label: "Best Streak", value: "28 days", color: "neon-green" },
  { icon: Calendar, label: "Total Logs", value: "156", color: "neon-cyan" },
];

export default function HistoryPage() {
  const [snapshots, setSnapshots] = useState<BlockchainSnapshot[]>([]);
  const router = useRouter();

  useEffect(() => {
    const loaded = loadSnapshots();
    setSnapshots(loaded);
  }, []);

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="container mx-auto px-4 pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
            <HistoryIcon className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent font-medium">Emotional Journey</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Emotional <span className="text-accent">History</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track your emotional journey over time and see how far you&apos;ve come.
          </p>
        </motion.div>

        {/* Blockchain Stats */}
        {snapshots.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <GlowCard glowColor="green" hover={false}>
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-neon-green">#</div>
                  <div>
                    <p className="text-sm text-muted-foreground">Blockchain Snapshots</p>
                    <p className="text-2xl font-bold text-foreground">{snapshots.length} Total</p>
                  </div>
                </div>
                <div className="flex gap-8">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-neon-cyan">{snapshots.filter(s => !s.mock).length}</p>
                    <p className="text-xs text-muted-foreground">On-Chain</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-neon-pink">{snapshots.filter(s => s.severity === 'high').length}</p>
                    <p className="text-xs text-muted-foreground">High Risk</p>
                  </div>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Timeline */}
          <div className="lg:col-span-2 space-y-8">
            {/* Week-over-Week Trend */}
            <GlowCard glowColor="cyan">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Week-over-Week Trend</h3>
                  <p className="text-sm text-muted-foreground">Your wellness score progression</p>
                </div>
                <div className="flex items-center gap-2 text-neon-green">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-semibold">+35%</span>
                </div>
              </div>
              <TrendChartNew data={weeklyTrendData} color="cyan" />
            </GlowCard>

            {/* Timeline */}
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">Recent Activity</h3>
              {snapshots.length === 0 && historyData.length === 0 ? (
                <div className="text-center py-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-6xl mb-4"
                  >
                    #
                  </motion.div>
                  <h2 className="text-2xl font-bold mb-4 text-foreground">No Snapshots Yet</h2>
                  <p className="text-muted-foreground mb-8">Mint your first crisis snapshot from the dashboard</p>
                  <NeonButton onClick={() => router.push('/dashboard')}>
                    Go to Dashboard
                  </NeonButton>
                </div>
              ) : (
                <div className="space-y-0">
                  {historyData.map((item, index) => (
                    <TimelineItem
                      key={index}
                      title={item.title}
                      description={item.description}
                      date={item.date}
                      mood={item.mood}
                      isLast={index === historyData.length - 1}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Streak Stats */}
            <GlowCard glowColor="green">
              <h3 className="text-lg font-semibold text-foreground mb-4">Mood Streaks</h3>
              <div className="space-y-4">
                {streakBadges.map((badge, index) => (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-${badge.color}/10`}>
                        <badge.icon className={`w-4 h-4 text-${badge.color}`} />
                      </div>
                      <span className="text-sm text-muted-foreground">{badge.label}</span>
                    </div>
                    <span className="font-bold text-foreground">{badge.value}</span>
                  </motion.div>
                ))}
              </div>
            </GlowCard>

            {/* Milestone Badges Preview */}
            <GlowCard glowColor="purple">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Badges</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Champion", color: "neon-green" },
                  { label: "Zen Master", color: "neon-cyan" },
                  { label: "Resilient", color: "neon-purple" },
                ].map((badge, index) => (
                  <motion.div
                    key={badge.label}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                    className="aspect-square rounded-xl bg-muted/30 flex flex-col items-center justify-center p-2 border border-border/30 hover:border-neon-purple/50 transition-colors cursor-pointer"
                  >
                    <div className={`w-8 h-8 rounded-full bg-${badge.color}/20 mb-1`} />
                    <span className="text-xs text-muted-foreground text-center">{badge.label}</span>
                  </motion.div>
                ))}
              </div>
              <a
                href="/milestones"
                className="block text-center text-sm text-primary hover:underline mt-4"
              >
                View all milestones
              </a>
            </GlowCard>

            {/* Monthly Summary */}
            <GlowCard glowColor="pink">
              <h3 className="text-lg font-semibold text-foreground mb-4">December Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Average Mood</span>
                  <span className="font-semibold text-neon-cyan">72%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Peak Day</span>
                  <span className="font-semibold text-neon-green">Dec 1</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Low Day</span>
                  <span className="font-semibold text-neon-pink">Nov 28</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Improvement</span>
                  <span className="font-semibold text-neon-green">+18%</span>
                </div>
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </div>
  );
}
