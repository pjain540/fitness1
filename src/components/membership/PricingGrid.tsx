"use client";

import React from "react";
import Link from "next/link";
import { Check, Crown, Dumbbell, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface PlanItem {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceYearly: number;
  popular?: boolean;
  accent: "default" | "lime" | "orange";
  features: string[];
}

export const MEMBERSHIP_PLANS: PlanItem[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Essential gym floor access & foundational splits.",
    priceMonthly: 999,
    priceYearly: 799,
    accent: "default",
    features: [
      "Full Strength & Weight Floor Access",
      "Curated Workout Protocols",
      "Locker & Recovery Lounge",
      "Monthly Fitness Assessment",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Unlimited group classes, challenges & coaching check-ins.",
    priceMonthly: 1999,
    priceYearly: 1599,
    popular: true,
    accent: "lime",
    features: [
      "Everything in Starter",
      "Unlimited Group HIIT & Mobility",
      "Live Community Challenges & Badges",
      "1-on-1 Trainer Check-in Every Month",
      "Priority Equipment & Class Booking",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    tagline: "Custom diet planning, 1-on-1 coaching & 24/7 studio access.",
    priceMonthly: 3499,
    priceYearly: 2799,
    accent: "orange",
    features: [
      "Everything in Pro",
      "2× 1-on-1 Coaching Sessions / Month",
      "Custom Macro & Meal Blueprint",
      "24/7 Priority Studio Access",
      "Infrared Sauna & Cold Plunge Access",
    ],
  },
];

interface PricingGridProps {
  annual: boolean;
  onSelectPlan?: (planName: string) => void;
}

export function PricingGrid({ annual, onSelectPlan }: PricingGridProps) {
  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-6 items-stretch pt-3">
        {MEMBERSHIP_PLANS.map((plan) => {
          const price = annual ? plan.priceYearly : plan.priceMonthly;
          const yearlySavings = (plan.priceMonthly - plan.priceYearly) * 12;
          const Icon =
            plan.accent === "lime"
              ? Zap
              : plan.accent === "orange"
              ? Crown
              : Dumbbell;

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                plan.popular
                  ? "border-lime bg-gradient-to-b from-lime/12 via-card to-card shadow-2xl lime-glow md:-translate-y-2"
                  : plan.accent === "orange"
                  ? "border-border bg-gradient-to-b from-orange/10 via-card to-card hover:border-orange/50 hover:shadow-xl"
                  : "border-border bg-card hover:border-lime/40 hover:shadow-xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-lime text-lime-fg text-[11px] font-black uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-xl font-black tracking-tight">{plan.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {plan.tagline}
                    </p>
                  </div>
                  <div
                    className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 ${
                      plan.popular
                        ? "bg-lime text-lime-fg"
                        : plan.accent === "orange"
                        ? "bg-orange/15 text-orange"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Price Block */}
                <div className="p-4 rounded-2xl bg-muted/50 border border-border/80 space-y-1.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tight">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      / month
                    </span>
                    {annual && (
                      <span className="text-xs text-muted-foreground line-through ml-auto">
                        ₹{plan.priceMonthly.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  {annual ? (
                    <Badge variant="success" className="text-[10px]">
                      Save ₹{yearlySavings.toLocaleString("en-IN")} / year
                    </Badge>
                  ) : (
                    <p className="text-[11px] text-muted-foreground">
                      Billed monthly • No lock-in
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 h-4 w-4 rounded-full flex items-center justify-center shrink-0 ${
                            plan.popular
                              ? "bg-lime text-lime-fg"
                              : "bg-lime/15 text-lime"
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span className="text-xs sm:text-sm leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-6 mt-6 border-t border-border">
                {onSelectPlan ? (
                  <Button
                    variant={plan.popular ? "default" : "secondary"}
                    size="lg"
                    className={`w-full font-bold ${plan.popular ? "lime-glow" : ""}`}
                    onClick={() => onSelectPlan(plan.name)}
                  >
                    Choose {plan.name} <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Link href="/membership" className="block">
                    <Button
                      variant={plan.popular ? "default" : "secondary"}
                      size="lg"
                      className={`w-full font-bold ${plan.popular ? "lime-glow" : ""}`}
                    >
                      Choose {plan.name} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
