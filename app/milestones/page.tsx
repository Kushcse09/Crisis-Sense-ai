"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Award, 
  Trophy, 
  Star, 
  Zap, 
  Heart, 
  Sun, 
  Moon, 
  Shield,
  Flame,
  Target,
  Sparkles
} from "lucide-react";
import { MilestoneCard } from "@/components/ui/MilestoneCard";
import { GlowCard } from "@/components/ui/GlowCard";
import { NeonButton } from "@/components/ui/NeonButton";

const milestones = [
  {
    id: 1,
    title: "First Steps",
    description: "Completed your first burnout prediction",
    date: "Oct 15, 2024",
    unlocked: true,
    rarity: "common" as const,
    icon: <Star className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "Calm Champion",
    description: "Maintained low stress for 7 consecutive days",
    date: "Nov 15, 2024",
    unlocked: true,
    rarity: "rare" as const,
    icon: <Shield className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "Sleep Master",
    description: "Achieved 8+ hours of sleep for 14 days",
    date: "Nov 20, 2024",
    unlocked: true,
    rarity: "epic" as const,
    icon: <Moon className="w-6 h-6" />,
  },
  {
    id: 4,
    title: "Zen Warrior",
    description: "Completed 30 days without high burnout risk",
    unlocked: false,
    rarity: "legendary" as const,
    icon: <Trophy className="w-6 h-6" />,
  },
  {
    id: 5,
    title: "Social Butterfly",
    description: "Maintained high social activity for 2 weeks",
    date: "Nov 8, 2024",
    unlocked: true,
    rarity: "rare" as const,
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: 6,
    title: "Early Bird",
    description: "Logged mood before 8 AM for 21 days",
    unlocked: false,
    rarity: "epic" as const,
    icon: <Sun className="w-6 h-6" />,
  },
  {
    id: 7,
    title: "Streak Legend",
    description: "Achieved a 50-day wellness streak",
    unlocked: false,
    rarity: "legendary" as const,
    icon: <Flame className="w-6 h-6" />,
  },
  {
    id: 8,
    title: "Focus Master",
    description: "Reduced screen time by 20% for a month",
    date: "Oct 30, 2024",
    unlocked: true,
    rarity: "rare" as const,
    icon: <Target className="w-6 h-6" />,
  },
  {
    id: 9,
    title: "Energy Boost",
    description: "Maintained high energy levels for 10 days",
    date: "Nov 25, 2024",
    unlocked: true,
    rarity: "common" as const,
    icon: <Zap className="w-6 h-6" />,
  },
];

const stats = [
  { label: "Total Earned", value: "6", icon: Award },
  { label: "Common", value: "2", color: "neon-cyan" },
  { label: "Rare", value: "3", color: "neon-purple" },
  { label: "Epic", value: "1", color: "neon-pink" },
  { label: "Legendary", value: "0", color: "neon-orange" },
];

export default function MilestonesPage() {
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");

  const filteredMilestones = milestones.filter((m) => {
    if (filter === "unlocked") return m.unlocked;
    if (filter === "locked") return !m.unlocked;
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="container mx-auto px-4 pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-orange/10 border border-neon-orange/20 mb-4">
            <Award className="w-4 h-4 text-neon-orange" />
            <span className="text-sm text-neon-orange font-medium">Achievement Gallery</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Emotional <span className="text-neon-orange">Milestones</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Earn badges for your wellness achievements. Each milestone represents a step towards better mental health.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <GlowCard glowColor="pink" hover={false}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-neon-orange/10">
                  <Trophy className="w-8 h-8 text-neon-orange" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Badges Earned</p>
                  <p className="text-3xl font-bold text-foreground">6 / 9</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                {stats.slice(1).map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className={`text-2xl font-bold text-${stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[
            { key: "all", label: "All" },
            { key: "unlocked", label: "Unlocked" },
            { key: "locked", label: "Locked" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as typeof filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/30 text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredMilestones.map((milestone, index) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <MilestoneCard
                title={milestone.title}
                description={milestone.description}
                date={milestone.date}
                unlocked={milestone.unlocked}
                rarity={milestone.rarity}
                icon={milestone.icon}
              />
            </motion.div>
          ))}
        </div>

        {/* Mint CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <GlowCard glowColor="purple" className="text-center">
            <div className="p-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-flex p-4 rounded-full bg-gradient-neon-soft mb-4"
              >
                <Sparkles className="w-8 h-8 text-primary" />
              </motion.div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Mint Your Achievements as NFTs
              </h3>
              <p className="text-muted-foreground mb-6">
                Transform your emotional milestones into unique digital collectibles. 
                Each badge tells a story of your wellness journey.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <NeonButton variant="pink" className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  Mint New Milestone
                </NeonButton>
                <NeonButton variant="ghost" className="gap-2">
                  View on OpenSea
                </NeonButton>
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </div>
  );
}
