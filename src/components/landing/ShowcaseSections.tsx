"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Star,
  Trophy,
  ChevronDown,
  Mail,
  ArrowRight,
  Dumbbell,
  Clock,
  Flame,
  Award,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { INITIAL_ROUTINES, TRAINERS, INITIAL_CHALLENGES, EXERCISES } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";

const PROTOCOL_IMAGES: Record<string, string> = {
  "rt-1": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=500&fit=crop",
  "rt-2": "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=500&fit=crop",
  "rt-3": "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&h=500&fit=crop",
};

const PLANS = [
  {
    name: "Starter",
    priceMonthly: 999,
    priceYearly: 799,
    desc: "Essential workout logging & nutrition tracking.",
    features: ["Workout Builder & Timer", "Macro & Water Tracker", "Community Feed", "Basic Progress Charts"],
    popular: false,
  },
  {
    name: "Pro",
    priceMonthly: 1999,
    priceYearly: 1599,
    desc: "Full gym access, challenges & smart calendar.",
    features: ["Everything in Starter", "QR Gym Entry & Live Equipment", "All Fitness Challenges & XP", "PDF Analytics Reports"],
    popular: true,
  },
  {
    name: "Elite AI",
    priceMonthly: 3499,
    priceYearly: 2799,
    desc: "Unlimited AI Coach, Form Check & 1-on-1 priority.",
    features: ["Unlimited AI Fitness Coach", "AI Camera Form Assistant", "Comeback Mode Adaptive Engine", "20% Off Trainer Sessions"],
    popular: false,
  },
];

const FAQS = [
  {
    q: "How does the AI Fitness Coach personalize my plan?",
    a: "It adapts to your experience level, available equipment, time constraints, and recovery—even switching to Comeback Mode if you miss a few days.",
  },
  {
    q: "Is the AI Form Assistant a replacement for a personal trainer?",
    a: "No. Automated pose feedback provides approximate alignment and rep cues for general guidance; book certified FitSphere trainers for medical or advanced form coaching.",
  },
  {
    q: "Can I use FitSphere without a physical gym membership?",
    a: "Yes! Filter exercises by bodyweight or home dumbbells, train with online coaches, and track nutrition from anywhere.",
  },
];

export function ShowcaseSections() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeProtocolId, setActiveProtocolId] = useState(INITIAL_ROUTINES[0].id);
  const [challengeFilter, setChallengeFilter] = useState<string>("all");
  const [challenges, setChallenges] = useState(INITIAL_CHALLENGES);
  const [earnedXp, setEarnedXp] = useState(0);

  const toggleJoinChallenge = (id: string) => {
    setChallenges((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              joined: !c.joined,
              participantsCount: c.joined ? c.participantsCount - 1 : c.participantsCount + 1,
            }
          : c
      )
    );
  };

  const logChallengeStep = (id: string) => {
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id !== id || c.progress >= c.target) return c;
        const step = c.metric === "ml" ? 250 : 1;
        const nextProgress = Math.min(c.target, c.progress + step);
        if (nextProgress >= c.target) {
          setEarnedXp((xp) => xp + c.xpReward);
        }
        return { ...c, progress: nextProgress };
      })
    );
  };

  const filteredChallenges = challenges.filter(
    (c) => challengeFilter === "all" || c.frequency === challengeFilter
  );

  const activeProtocol =
    INITIAL_ROUTINES.find((r) => r.id === activeProtocolId) ?? INITIAL_ROUTINES[0];

  return (
    <>
      {/* Workout Programs */}
      <section id="programs" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="default">CURATED PROGRAMS</Badge>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Explore Training Protocols
              </h2>
            </div>
            <Link href="/programs">
              <Button variant="outline">
                View All Programs <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Numbered Interactive Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {INITIAL_ROUTINES.map((rt, idx) => {
                const isActive = rt.id === activeProtocol.id;
                return (
                  <button
                    key={rt.id}
                    type="button"
                    onClick={() => setActiveProtocolId(rt.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      isActive
                        ? "border-lime bg-lime/10 shadow-md"
                        : "border-border bg-card hover:bg-muted/50"
                    }`}
                  >
                    <span
                      className={`text-2xl font-black leading-none ${
                        isActive ? "text-lime" : "text-muted-foreground/50"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={isActive ? "default" : "secondary"}>
                          {rt.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground capitalize">
                          {rt.difficulty}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg leading-snug">{rt.title}</h3>
                      <p className="text-xs text-muted-foreground">
                        {rt.durationMin} min • ~{rt.estimatedCalories} kcal • {rt.exercises.length} exercises
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Editorial Spotlight Panel */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-border min-h-[380px] flex flex-col justify-end">
              <img
                src={PROTOCOL_IMAGES[activeProtocol.id] || PROTOCOL_IMAGES["rt-1"]}
                alt={activeProtocol.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15" />

              <div className="relative z-10 p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="orange">{activeProtocol.category}</Badge>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-semibold capitalize">
                    {activeProtocol.difficulty}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {activeProtocol.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-5 text-xs text-white/80 mt-2">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-lime" /> {activeProtocol.durationMin} min
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 text-orange" /> ~{activeProtocol.estimatedCalories} kcal
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Dumbbell className="h-3.5 w-3.5 text-cyan" /> {activeProtocol.exercises.length} core movements
                    </span>
                  </div>
                </div>

                {/* Included Movements Pills */}
                <div className="flex flex-wrap gap-2">
                  {activeProtocol.exercises.map((item) => {
                    const ex = EXERCISES.find((e) => e.id === item.exerciseId);
                    if (!ex) return null;
                    return (
                      <span
                        key={item.instanceId}
                        className="px-3 py-1 rounded-full bg-black/60 border border-white/15 text-white text-xs font-medium"
                      >
                        {ex.name} ({item.sets}×{item.reps})
                      </span>
                    );
                  })}
                </div>

                <Link href="/programs" className="inline-block">
                  <Button size="lg" className="lime-glow font-bold">
                    Explore Full Protocol <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Trainers */}
      <section id="trainers" className="py-20 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="orange">ELITE COACHING</Badge>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Train With Certified Specialists
              </h2>
            </div>
            <Link href="/trainers">
              <Button variant="outline">
                Browse Marketplace <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRAINERS.map((tr) => (
              <Card key={tr.id} className="overflow-hidden">
                <img
                  src={tr.avatar}
                  alt={tr.name}
                  className="h-52 w-full object-cover"
                />
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base">{tr.name}</h3>
                    <span className="flex items-center gap-1 text-xs font-semibold text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-amber-400" /> {tr.rating}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{tr.title}</p>
                  <div className="flex flex-wrap gap-1">
                    {tr.specialties.slice(0, 2).map((sp) => (
                      <Badge key={sp} variant="secondary" className="text-[10px]">
                        {sp}
                      </Badge>
                    ))}
                  </div>
                  <div className="pt-2 flex items-center justify-between border-t border-border">
                    <span className="font-bold text-sm">
                      ₹{tr.hourlyRate.toLocaleString("en-IN")}/hr
                    </span>
                    <Link href="/trainers">
                      <Button size="sm">Book</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Community Challenges with Theme-Aware Moving Background & Overlay */}
      <section className="relative overflow-hidden py-20 border-t border-border bg-background text-foreground">
        <motion.img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&h=900&fit=crop"
          alt="Athletes training in gym"
          animate={{ scale: [1, 1.12, 1], x: [0, -28, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/80 dark:from-black/80 dark:via-black/65 dark:to-black/85" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="default">GAMIFICATION</Badge>
                {earnedXp > 0 && (
                  <Badge variant="orange">+{earnedXp} XP Earned!</Badge>
                )}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Live Community Challenges
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["all", "daily", "weekly", "monthly"] as const).map((freq) => (
                <Button
                  key={freq}
                  size="sm"
                  variant={challengeFilter === freq ? "default" : "outline"}
                  onClick={() => setChallengeFilter(freq)}
                  className="capitalize bg-card/80 backdrop-blur-sm"
                >
                  {freq}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Interactive Horizontal Challenge Tracks */}
            <div className="lg:col-span-8 divide-y divide-border rounded-3xl border border-border bg-card/75 dark:bg-black/60 backdrop-blur-md overflow-hidden shadow-lg">
              {filteredChallenges.map((ch) => {
                const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
                const completed = ch.progress >= ch.target;
                const radius = 22;
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (pct / 100) * circumference;

                return (
                  <div
                    key={ch.id}
                    className={`group p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 transition-all duration-300 hover:pl-7 ${
                      completed
                        ? "bg-emerald-500/5 hover:bg-emerald-500/10"
                        : ch.joined
                        ? "hover:bg-lime/10"
                        : "hover:bg-muted/60"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {/* Circular SVG Progress Ring */}
                      <div className="relative h-14 w-14 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            fill="none"
                            stroke="var(--muted)"
                            strokeWidth="5"
                          />
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            fill="none"
                            stroke={completed ? "#10b981" : "var(--accent-lime)"}
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-500"
                          />
                        </svg>
                        <span className="absolute text-[11px] font-black">{pct}%</span>
                      </div>

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="cyan" className="capitalize text-[10px]">
                            {ch.frequency} • {ch.endsIn}
                          </Badge>
                          <span className="text-xs font-black text-lime">
                            +{ch.xpReward} XP
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            • {ch.participantsCount.toLocaleString()} joined
                          </span>
                        </div>
                        <h3 className="font-bold text-base truncate transition-colors group-hover:text-lime">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {ch.description} ({ch.progress}/{ch.target} {ch.metric})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-auto">
                      {completed ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-500 text-xs font-bold">
                          <Award className="h-3.5 w-3.5" /> {ch.badgeName}
                        </span>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            variant={ch.joined ? "secondary" : "default"}
                            onClick={() => toggleJoinChallenge(ch.id)}
                          >
                            {ch.joined ? "Joined ✓" : "Join"}
                          </Button>
                          {ch.joined && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => logChallengeStep(ch.id)}
                            >
                              +{ch.metric === "ml" ? "250ml" : "1"}
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Live XP & Badge Vault Panel */}
            <div className="lg:col-span-4 rounded-3xl border border-border bg-card/80 dark:bg-black/65 backdrop-blur-md p-6 flex flex-col justify-between space-y-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-lime/50 hover:shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Live Arena Vault
                  </span>
                  <Trophy className="h-5 w-5 text-lime" />
                </div>

                <div className="p-4 rounded-2xl bg-muted/50 border border-border flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Session XP</p>
                    <p className="text-3xl font-black text-lime">
                      {(4850 + earnedXp).toLocaleString()}
                    </p>
                  </div>
                  <div className="h-11 w-11 rounded-2xl bg-lime text-lime-fg flex items-center justify-center font-black">
                    <Zap className="h-5 w-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Challenge Badges
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {challenges.map((ch) => {
                      const unlocked = ch.progress >= ch.target;
                      return (
                        <span
                          key={ch.id}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 hover:scale-105 ${
                            unlocked
                              ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-500"
                              : "bg-muted/40 border-border text-muted-foreground opacity-60 hover:opacity-100"
                          }`}
                        >
                          {unlocked ? "🏆 " : "🔒 "}
                          {ch.badgeName}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="text-xs text-muted-foreground pt-3 border-t border-border">
                Tip: Tap <span className="font-semibold text-foreground">+1</span> on any joined challenge to fill its ring and unlock its badge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="pricing" className="py-20 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-3">
            <Badge variant="default">MEMBERSHIPS</Badge>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Invest In Your Consistency
            </h2>
            <div className="inline-flex items-center gap-2 rounded-xl bg-muted p-1 border border-border">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  !annual ? "bg-card shadow-sm" : "text-muted-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  annual ? "bg-lime text-lime-fg shadow-sm" : "text-muted-foreground"
                }`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <Card
                key={plan.name}
                className={plan.popular ? "border-lime lime-glow relative" : ""}
              >
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>{plan.name}</CardTitle>
                    {plan.popular && <Badge variant="default">Most Popular</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground pt-1">{plan.desc}</p>
                  <p className="text-4xl font-black pt-3">
                    ₹{(annual ? plan.priceYearly : plan.priceMonthly).toLocaleString("en-IN")}
                    <span className="text-sm font-normal text-muted-foreground">/mo</span>
                  </p>
                </CardHeader>
                <CardContent className="space-y-5">
                  <ul className="space-y-2.5 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-lime shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/membership" className="block">
                    <Button
                      variant={plan.popular ? "default" : "secondary"}
                      className="w-full"
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Studio Image Collage */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Badge variant="default">GOT QUESTIONS?</Badge>
            <h2 className="text-3xl font-black tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 pt-2">
              {FAQS.map((item, idx) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:border-lime/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between text-left font-semibold text-sm cursor-pointer"
                  >
                    {item.q}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openFaq === idx ? "rotate-180 text-lime" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Asymmetric Bento Image Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="group relative h-56 rounded-2xl overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&h=600&fit=crop"
                  alt="Strength Floor"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white">
                  Strength Floor
                </span>
              </div>
              <div className="group relative h-40 rounded-2xl overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=700&h=500&fit=crop"
                  alt="Recovery Lounge"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-lime">
                  Mobility &amp; Recovery
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="group relative h-40 rounded-2xl overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=700&h=500&fit=crop"
                  alt="HIIT Turf"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-orange">
                  Conditioning Turf
                </span>
              </div>
              <div className="group relative h-56 rounded-2xl overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&h=600&fit=crop"
                  alt="1-on-1 Coaching"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white">
                  1-on-1 Coaching
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
