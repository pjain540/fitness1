"use client";

import React, { useState } from "react";
import { Check, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const PLANS = [
  {
    name: "Starter",
    priceMonthly: 999,
    priceYearly: 799,
    desc: "Essential gym access & foundational training plans.",
    features: [
      "Full Gym Floor Access",
      "Curated Workout Protocols",
      "Locker & Recovery Lounge",
      "Monthly Fitness Assessment",
    ],
    popular: false,
  },
  {
    name: "Pro",
    priceMonthly: 1999,
    priceYearly: 1599,
    desc: "Unlimited classes, smart tracking & challenges.",
    features: [
      "Everything in Starter",
      "Unlimited Group HIIT & Mobility",
      "Community Challenges & Events",
      "1 Trainer Check-in / Month",
    ],
    popular: true,
  },
  {
    name: "Elite AI",
    priceMonthly: 3499,
    priceYearly: 2799,
    desc: "Personalized coaching, nutrition & priority perks.",
    features: [
      "Everything in Pro",
      "2x 1-on-1 Coaching Sessions / Mo",
      "Custom Macro & Meal Blueprint",
      "24/7 Priority Studio Access",
    ],
    popular: false,
  },
];

export default function MembershipPage() {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [joinedMsg, setJoinedMsg] = useState<string | null>(null);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !email.trim()) return;
    setJoinedMsg(`Pass reserved for the ${selectedPlan} plan! Check ${email} for onboarding details.`);
    setSelectedPlan(null);
    setEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <PageBanner
        badge="MEMBERSHIP PLANS"
        titlePrefix="Simple, Transparent"
        rotatingWords={["Pricing", "Memberships", "Plans"]}
        title=""
        description="No hidden initiation fees. Pause or switch tiers anytime."
        rightSlot={
          <div className="inline-flex items-center gap-2 rounded-xl bg-muted p-1 border border-border">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                !annual ? "bg-card shadow-sm" : "text-muted-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                annual ? "bg-lime text-lime-fg shadow-sm" : "text-muted-foreground"
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 space-y-12">

        {joinedMsg && (
          <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0" /> {joinedMsg}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={plan.popular ? "border-lime lime-glow" : ""}
            >
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  {plan.popular && <Badge variant="default">Most Popular</Badge>}
                </div>
                <p className="text-sm text-muted-foreground pt-1">{plan.desc}</p>
                <p className="text-4xl font-black pt-4">
                  ₹{(annual ? plan.priceYearly : plan.priceMonthly).toLocaleString("en-IN")}
                  <span className="text-sm font-normal text-muted-foreground">/mo</span>
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-lime shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? "default" : "secondary"}
                  className="w-full"
                  onClick={() => setSelectedPlan(plan.name)}
                >
                  Choose {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <Card className="max-w-md w-full p-6 space-y-4">
              <h3 className="text-xl font-black">Reserve {selectedPlan} Membership</h3>
              <p className="text-xs text-muted-foreground">
                Enter your email to lock in your {annual ? "Annual" : "Monthly"} rate and schedule your complimentary gym tour.
              </p>
              <form onSubmit={handleJoin} className="space-y-3">
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setSelectedPlan(null)}>
                    Cancel
                  </Button>
                  <Button type="submit">Reserve Pass</Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
