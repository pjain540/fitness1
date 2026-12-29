"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calculator, Target, ArrowRight, Flame, Zap, Dumbbell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const GOALS = [
  {
    id: "fat_loss",
    label: "Lean Fat Loss",
    calories: "2,150 kcal",
    split: "40% P / 35% C / 25% F",
    sessions: "4x Strength + 2x HIIT",
    highlight: "Calorie deficit with muscle-sparing high protein & step targets.",
  },
  {
    id: "muscle_gain",
    label: "Hypertrophy & Mass",
    calories: "2,850 kcal",
    split: "30% P / 48% C / 22% F",
    sessions: "5x Push/Pull/Legs",
    highlight: "Progressive overload tracking with automated +2.5kg PR nudges.",
  },
  {
    id: "endurance",
    label: "Athletic Conditioning",
    calories: "2,500 kcal",
    split: "28% P / 50% C / 22% F",
    sessions: "3x Zone-2 + 2x MetCon",
    highlight: "VO2 max intervals paired with glycogen-focused meal timing.",
  },
  {
    id: "mobility",
    label: "Strength & Mobility",
    calories: "2,300 kcal",
    split: "32% P / 40% C / 28% F",
    sessions: "3x Full Body + 2x Flow",
    highlight: "Joint longevity, core bracing, and AI posture form checks.",
  },
];

export function InteractiveTools() {
  const [selectedGoal, setSelectedGoal] = useState(GOALS[0]);
  const [heightCm, setHeightCm] = useState(176);
  const [weightKg, setWeightKg] = useState(76);

  const heightM = heightCm / 100;
  const bmi = +(weightKg / (heightM * heightM)).toFixed(1);
  const bmiCategory =
    bmi < 18.5
      ? { label: "Underweight", variant: "cyan" as const }
      : bmi < 25
      ? { label: "Optimal Range", variant: "success" as const }
      : bmi < 30
      ? { label: "Overweight", variant: "orange" as const }
      : { label: "High Risk", variant: "danger" as const };

  return (
    <section id="tools" className="py-20 border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <Badge variant="cyan">INTERACTIVE ENGINE</Badge>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Preview Your Personal Blueprint
          </h2>
          <p className="text-muted-foreground">
            Select your primary goal and dial in your metrics to see how FitSphere calibrates your daily targets.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Fitness Goal Selector */}
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-lime" /> Fitness Goal Selector
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-2.5">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGoal(g)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedGoal.id === g.id
                        ? "border-lime bg-lime/10 text-foreground font-semibold"
                        : "border-border bg-background hover:bg-muted text-muted-foreground"
                    }`}
                  >
                    <p className="text-sm font-bold">{g.label}</p>
                    <p className="text-xs opacity-80 mt-0.5">{g.sessions}</p>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-muted/60 border border-border p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Recommended Protocol
                  </span>
                  <Badge variant="default">{selectedGoal.calories} / day</Badge>
                </div>
                <p className="text-sm">{selectedGoal.highlight}</p>
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5 text-orange" /> Macro Split
                    </span>
                    <p className="font-bold mt-1">{selectedGoal.split}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Dumbbell className="h-3.5 w-3.5 text-lime" /> Weekly Cadence
                    </span>
                    <p className="font-bold mt-1">{selectedGoal.sessions}</p>
                  </div>
                </div>
              </div>

              <Link href="/planner" className="block">
                <Button className="w-full">
                  Build My Diet Plan <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Interactive BMI Calculator */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-orange" /> Interactive BMI & Body Index
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Height</span>
                    <span className="font-bold">{heightCm} cm</span>
                  </div>
                  <input
                    type="range"
                    min={140}
                    max={215}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full accent-[var(--accent-lime)] cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Weight</span>
                    <span className="font-bold">{weightKg} kg</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={150}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-[var(--accent-lime)] cursor-pointer"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-muted/60 border border-border p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Estimated BMI
                  </p>
                  <p className="text-4xl font-black mt-1">{bmi}</p>
                </div>
                <div className="text-right space-y-1">
                  <Badge variant={bmiCategory.variant}>{bmiCategory.label}</Badge>
                  <p className="text-xs text-muted-foreground">
                    Healthy range: 18.5 – 24.9
                  </p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-lime shrink-0" />
                BMI is a baseline screening metric. Inside FitSphere, track body-fat % and strength ratios for true recomposition.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
