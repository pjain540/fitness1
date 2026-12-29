"use client";

import React, { useState } from "react";
import Link from "next/link";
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
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { INITIAL_ROUTINES, TRAINERS, INITIAL_CHALLENGES, EXERCISES } from "@/data/mockData";

const PROTOCOL_IMAGES: Record<string, string> = {
  "rt-1": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=500&fit=crop",
  "rt-2": "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=500&fit=crop",
  "rt-3": "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&h=500&fit=crop",
};

const PLANS = [
  {
    name: "Starter",
    priceMonthly: 19,
    priceYearly: 15,
    desc: "Essential workout logging & nutrition tracking.",
    features: ["Workout Builder & Timer", "Macro & Water Tracker", "Community Feed", "Basic Progress Charts"],
    popular: false,
  },
  {
    name: "Pro",
    priceMonthly: 39,
    priceYearly: 31,
    desc: "Full gym access, challenges & smart calendar.",
    features: ["Everything in Starter", "QR Gym Entry & Live Equipment", "All Fitness Challenges & XP", "PDF Analytics Reports"],
    popular: true,
  },
  {
    name: "Elite AI",
    priceMonthly: 69,
    priceYearly: 55,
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
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeProtocolId, setActiveProtocolId] = useState(INITIAL_ROUTINES[0].id);

  const activeProtocol =
    INITIAL_ROUTINES.find((r) => r.id === activeProtocolId) ?? INITIAL_ROUTINES[0];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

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
                    <span className="font-bold text-sm">${tr.hourlyRate}/hr</span>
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

      {/* Upcoming Challenges */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="default">GAMIFICATION</Badge>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Live Community Challenges
              </h2>
            </div>
            <Link href="/membership">
              <Button variant="outline">
                Join Challenges <Trophy className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INITIAL_CHALLENGES.map((ch) => (
              <Card key={ch.id} className="p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <Badge variant="cyan" className="capitalize">
                    {ch.frequency}
                  </Badge>
                  <span className="text-xs font-bold text-lime">
                    +{ch.xpReward} XP
                  </span>
                </div>
                <h3 className="font-bold">{ch.title}</h3>
                <p className="text-xs text-muted-foreground">{ch.description}</p>
                <p className="text-xs font-medium text-muted-foreground">
                  {ch.participantsCount.toLocaleString()} athletes joined
                </p>
              </Card>
            ))}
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
                    ${annual ? plan.priceYearly : plan.priceMonthly}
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

      {/* FAQ & Newsletter */}
      <section className="py-20 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-black">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-border bg-card p-4"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between text-left font-semibold text-sm cursor-pointer"
                  >
                    {item.q}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openFaq === idx ? "rotate-180" : ""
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

          <Card className="p-6 flex flex-col justify-center space-y-4 bg-muted/40">
            <Mail className="h-8 w-8 text-lime" />
            <h3 className="text-xl font-black">Weekly Performance Brief</h3>
            <p className="text-sm text-muted-foreground">
              Get evidence-based training protocols, high-protein recipes, and FitSphere feature drops.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-500 text-sm font-semibold">
                You&apos;re subscribed! Welcome to FitSphere Insider.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button type="submit">Join</Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
