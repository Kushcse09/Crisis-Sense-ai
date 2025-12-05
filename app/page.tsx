"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Activity,
  Sparkles,
  Eye,
  Award,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  Check,
} from "lucide-react";
import { NeonButton } from "@/components/ui/NeonButton";
import { GlowCard } from "@/components/ui/GlowCard";

const features = [
  {
    icon: Brain,
    title: "AI Crisis Forecast",
    description:
      "Advanced prediction engine analyzing mood, sleep, work, anxiety, and social patterns to predict burnout risk.",
    color: "pink" as const,
  },
  {
    icon: Activity,
    title: "Behavioral Simulation",
    description:
      "Detect anomalies, stress spikes, and pattern breaks before they escalate into full crisis.",
    color: "cyan" as const,
  },
  {
    icon: Eye,
    title: "AR Mood Aura",
    description:
      "Visualize your emotional state through augmented reality with stunning neon aura effects.",
    color: "purple" as const,
  },
  {
    icon: Award,
    title: "Emotional Milestones",
    description:
      "Earn badges for wellness achievements and track your emotional growth journey.",
    color: "green" as const,
  },
];



const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for trying out CrisisSense",
    features: [
      "Basic mood tracking",
      "Weekly reports",
      "1 milestone badge",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    description: "For individuals serious about wellness",
    features: [
      "AI burnout predictions",
      "Daily analytics",
      "Unlimited milestones",
      "AR visualizer",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    description: "For teams and organizations",
    features: [
      "Everything in Pro",
      "Team dashboard",
      "Anonymous aggregates",
      "Custom integrations",
      "Dedicated success manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

// Floating particle component
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: ["#ff0080", "#00ffff", "#aa00ff", "#00ff88"][i % 4],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}



// Glitch text effect
function GlitchText({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <motion.span
        className="absolute top-0 left-0 text-neon-cyan opacity-70"
        animate={{ x: [-2, 2, -2], opacity: [0.7, 0.3, 0.7] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        style={{ clipPath: "inset(0 0 50% 0)" }}
      >
        {children}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 text-neon-pink opacity-70"
        animate={{ x: [2, -2, 2], opacity: [0.7, 0.3, 0.7] }}
        transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
        style={{ clipPath: "inset(50% 0 0 0)" }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center gradient-mesh cyber-grid"
      >
        {/* Floating Particles */}
        <FloatingParticles />
        
        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -30, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-pink/10 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ y: [0, 30, 0], x: [0, -20, 0], scale: [1.1, 1, 1.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[120px]"
          />
        </div>

        {/* Animated grid lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`h-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent w-full"
              style={{ top: `${i * 10}%` }}
              animate={{ opacity: [0.2, 0.5, 0.2], scaleX: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`v-${i}`}
              className="absolute w-px bg-gradient-to-b from-transparent via-neon-pink to-transparent h-full"
              style={{ left: `${i * 10}%` }}
              animate={{ opacity: [0.2, 0.5, 0.2], scaleY: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-10 container mx-auto px-4 text-center pt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-primary" />
              </motion.div>
              <span className="text-sm text-primary font-medium">
                Built for Kiroween 2024
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-foreground block"
              >
                Forecast
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="text-gradient-neon block"
              >
                <GlitchText>Emotional Burnout</GlitchText>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="text-foreground block"
              >
                Before It Happens
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
            >
              CrisisSense uses cutting-edge AI to analyze your behavioral
              patterns and predict burnout risk, helping you take action before
              it&apos;s too late.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/predict">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <NeonButton size="lg" className="gap-2">
                    <Sparkles className="w-5 h-5" />
                    Start Prediction
                  </NeonButton>
                </motion.div>
              </Link>
              <Link href="/dashboard">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <NeonButton variant="ghost" size="lg" className="gap-2">
                    View Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </NeonButton>
                </motion.div>
              </Link>
            </motion.div>


          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <FloatingParticles />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">Core Features</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Powerful <span className="text-primary">Features</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to monitor, predict, and improve your mental
              wellness journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlowCard
                  glowColor={feature.color}
                  className="flex items-start gap-4 h-full"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className={`p-3 rounded-lg bg-neon-${feature.color}/10 flex-shrink-0`}
                  >
                    <feature.icon className={`w-6 h-6 text-neon-${feature.color}`} />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 relative gradient-mesh">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              How It <span className="text-secondary">Works</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Input Your Data",
                description:
                  "Track your mood, sleep, work hours, and daily activities through our intuitive interface.",
              },
              {
                icon: Brain,
                title: "AI Analysis",
                description:
                  "Our advanced AI analyzes patterns and correlations to identify burnout risk factors.",
              },
              {
                icon: Shield,
                title: "Get Insights",
                description:
                  "Receive personalized predictions and actionable recommendations to prevent burnout.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative"
              >
                <div className="glass-panel p-8 rounded-xl border border-border/30 text-center h-full">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6"
                  >
                    <step.icon className="w-6 h-6 text-secondary" />
                  </motion.div>
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                    className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm"
                  >
                    {index + 1}
                  </motion.span>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Pricing */}
      <section id="pricing" className="py-24 relative gradient-mesh">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Simple <span className="text-primary">Pricing</span>
            </h2>
            <p className="text-muted-foreground">
              Choose the plan that fits your wellness journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`glass-panel p-8 rounded-xl border ${
                  plan.highlighted
                    ? "border-primary/50 shadow-neon-pink"
                    : "border-border/30"
                } relative`}
              >
                {plan.highlighted && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2"
                  >
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Most Popular
                    </span>
                  </motion.div>
                )}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-neon-green" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                <NeonButton
                  variant={plan.highlighted ? "pink" : "ghost"}
                  className="w-full"
                >
                  {plan.cta}
                </NeonButton>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <FloatingParticles />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel p-12 rounded-2xl border border-primary/30 text-center max-w-3xl mx-auto relative overflow-hidden"
          >
            <motion.div
              animate={{
                background: [
                  "linear-gradient(to right, rgba(255,0,128,0.1), rgba(170,0,255,0.1), rgba(0,255,255,0.1))",
                  "linear-gradient(to right, rgba(0,255,255,0.1), rgba(255,0,128,0.1), rgba(170,0,255,0.1))",
                  "linear-gradient(to right, rgba(170,0,255,0.1), rgba(0,255,255,0.1), rgba(255,0,128,0.1))",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute inset-0"
            />
            <div className="relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Protect Your Mental Health?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of professionals who use CrisisSense to stay
                ahead of burnout and maintain peak performance.
              </p>
              <Link href="/predict">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <NeonButton size="lg" className="gap-2">
                    <Sparkles className="w-5 h-5" />
                    Start Your Free Prediction
                  </NeonButton>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Warning Banner */}
      <div className="container mx-auto px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-4 bg-yellow-900/20 border border-yellow-600/30 rounded-lg"
        >
          <p className="text-sm text-yellow-200 text-center">
            Warning: This tool is for awareness and early intervention. If
            you&apos;re experiencing a crisis, please contact a mental health
            professional or crisis helpline immediately.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
