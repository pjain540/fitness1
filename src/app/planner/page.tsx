"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Utensils, ShieldAlert, RefreshCw, RotateCcw, MessageCircle, Send, PhoneCall } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { FITNESS_QA, findFitnessAnswer, type QAItem } from "@/data/fitnessQA";

type DietGoal = "fat_loss" | "muscle_gain" | "maintenance";
type DietPref = "balanced" | "high_protein" | "vegetarian" | "vegan" | "keto";

interface GeneratedMeal {
  slot: string;
  name: string;
  items: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

const MEAL_TEMPLATES: Record<DietPref, GeneratedMeal[]> = {
  balanced: [
    { slot: "Breakfast", name: "Overnight Protein Oats & Berries", items: "60g rolled oats, 1 scoop whey, blueberries, 10g almonds", calories: 420, protein: 34, carbs: 50, fat: 9 },
    { slot: "Lunch", name: "Grilled Chicken & Quinoa Bowl", items: "150g chicken breast, 120g cooked quinoa, roasted veggies, olive oil", calories: 560, protein: 46, carbs: 48, fat: 18 },
    { slot: "Snack", name: "Greek Yogurt & Apple", items: "200g 0% Greek yogurt, 1 medium apple, cinnamon", calories: 220, protein: 20, carbs: 26, fat: 2 },
    { slot: "Dinner", name: "Wild Salmon & Sweet Potato", items: "160g baked salmon, 180g sweet potato, steamed broccoli", calories: 580, protein: 40, carbs: 44, fat: 24 },
  ],
  high_protein: [
    { slot: "Breakfast", name: "Egg White & Whole Egg Scramble", items: "2 whole eggs + 4 egg whites, 2 slices sourdough, spinach", calories: 410, protein: 38, carbs: 34, fat: 12 },
    { slot: "Lunch", name: "Lean Turkey & Brown Rice Plate", items: "180g turkey breast, 130g brown rice, avocado, salsa", calories: 590, protein: 52, carbs: 46, fat: 16 },
    { slot: "Snack", name: "Whey Isolate Shake & Almonds", items: "1.5 scoops whey isolate, 20g raw almonds", calories: 290, protein: 42, carbs: 5, fat: 11 },
    { slot: "Dinner", name: "Herb Chicken & Roasted Greens", items: "200g grilled chicken, asparagus, zucchini, 1 tsp olive oil", calories: 470, protein: 54, carbs: 14, fat: 14 },
  ],
  vegetarian: [
    { slot: "Breakfast", name: "Paneer & Moong Dal Chilla", items: "2 savory lentil crepes stuffed with 80g low-fat paneer, mint chutney", calories: 430, protein: 28, carbs: 44, fat: 14 },
    { slot: "Lunch", name: "Chickpea, Quinoa & Greek Yogurt Bowl", items: "140g chickpeas, 120g quinoa, cucumber, 100g yogurt dressing", calories: 540, protein: 26, carbs: 66, fat: 14 },
    { slot: "Snack", name: "Cottage Cheese & Walnuts", items: "150g low-fat cottage cheese, 15g walnuts, berries", calories: 260, protein: 22, carbs: 12, fat: 13 },
    { slot: "Dinner", name: "Grilled Tofu & Stir-Fry Veggies", items: "180g firm tofu, bell peppers, broccoli, soy-ginger glaze, 100g rice", calories: 510, protein: 32, carbs: 48, fat: 18 },
  ],
  vegan: [
    { slot: "Breakfast", name: "Pea-Protein Chia Smoothie Bowl", items: "1 scoop plant protein, 300ml soy milk, 1 tbsp chia, banana", calories: 410, protein: 30, carbs: 46, fat: 10 },
    { slot: "Lunch", name: "Lentil & Roasted Sweet Potato Salad", items: "180g cooked lentils, 150g sweet potato, kale, tahini", calories: 550, protein: 26, carbs: 68, fat: 16 },
    { slot: "Snack", name: "Roasted Edamame & Hummus", items: "100g edamame, 50g hummus, carrot sticks", calories: 250, protein: 18, carbs: 20, fat: 10 },
    { slot: "Dinner", name: "Tempeh & Brown Rice Stir-Fry", items: "160g tempeh, mixed greens, sesame oil, 120g brown rice", calories: 540, protein: 34, carbs: 50, fat: 20 },
  ],
  keto: [
    { slot: "Breakfast", name: "Avocado & 3-Egg Omelette", items: "3 eggs, 1/2 avocado, cheddar, spinach cooked in butter", calories: 520, protein: 30, carbs: 6, fat: 42 },
    { slot: "Lunch", name: "Salmon Caesar Salad (No Croutons)", items: "170g grilled salmon, romaine, parmesan, olive oil dressing", calories: 560, protein: 40, carbs: 5, fat: 41 },
    { slot: "Snack", name: "Macadamia Nuts & Almond Butter", items: "30g macadamia nuts, 2 tbsp almond butter", calories: 310, protein: 7, carbs: 6, fat: 29 },
    { slot: "Dinner", name: "Paneer / Steak & Garlic Butter Broccoli", items: "180g steak or paneer, roasted broccoli with garlic butter", calories: 540, protein: 42, carbs: 8, fat: 38 },
  ],
};

export default function PlannerPage() {
  const [tab, setTab] = useState("diet");
  const [goal, setGoal] = useState<DietGoal>("fat_loss");
  const [pref, setPref] = useState<DietPref>("balanced");
  const [weightKg, setWeightKg] = useState(75);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedMeal[]>(MEAL_TEMPLATES.balanced);

  const [qaCategory, setQaCategory] = useState<string>("All");
  const [qaInput, setQaInput] = useState("");
  const [chatHistory, setChatHistory] = useState<
    { id: string; role: "user" | "guide"; text: string; showContactLink?: boolean }[]
  >([
    {
      id: "welcome",
      role: "guide",
      text: "Hi! I'm your FitSphere Smart Guide. Ask a question below or type your own query.",
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleAskQuestion = (item: QAItem) => {
    setChatHistory((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: item.question },
      {
        id: `g-${Date.now() + 1}`,
        role: "guide",
        text: item.answer,
        showContactLink: item.id === "q11",
      },
    ]);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaInput.trim()) return;
    const reply = findFitnessAnswer(qaInput);
    setChatHistory((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: qaInput },
      {
        id: `g-${Date.now() + 1}`,
        role: "guide",
        text: reply.text,
        showContactLink: reply.showContactLink,
      },
    ]);
    setQaInput("");
  };

  const scaleFactor =
    goal === "fat_loss" ? 0.9 : goal === "muscle_gain" ? 1.2 : 1.0;

  const generateDietPlan = () => {
    const base = MEAL_TEMPLATES[pref].map((m) => ({
      ...m,
      calories: Math.round(m.calories * scaleFactor),
      protein: Math.round(m.protein * scaleFactor),
      carbs: Math.round(m.carbs * scaleFactor),
      fat: Math.round(m.fat * scaleFactor),
    }));
    setGeneratedPlan(base);
  };

  const totals = generatedPlan.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      carbs: acc.carbs + m.carbs,
      fat: acc.fat + m.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const filteredQuestions = FITNESS_QA.filter(
    (q) => qaCategory === "All" || q.category === qaCategory
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <PageBanner
        badge="SMART DIET & FITNESS PLANNER"
        titlePrefix="Build Your Daily"
        rotatingWords={["Diet Plan", "Macros", "Meal Guide"]}
        title="& Expert Q&A"
        description="Customize your goal and dietary preference to generate a macro-balanced meal schedule, or browse instant Q&A."
        rightSlot={
          <Tabs
            value={tab}
            onValueChange={setTab}
            items={[
              { value: "diet", label: "Diet Plan Generator" },
              { value: "qa", label: `Fitness & Diet Q&A (${FITNESS_QA.length})` },
            ]}
          />
        }
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">

        {tab === "diet" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-4 p-6 space-y-5 h-fit">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Utensils className="h-5 w-5 text-lime" /> Your Preferences
              </CardTitle>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">
                    Primary Goal
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as DietGoal)}
                    className="mt-1 flex h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                  >
                    <option value="fat_loss">Fat Loss (Calorie Deficit)</option>
                    <option value="maintenance">Maintenance & Energy</option>
                    <option value="muscle_gain">Muscle Gain (Surplus)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground">
                    Dietary Preference
                  </label>
                  <select
                    value={pref}
                    onChange={(e) => setPref(e.target.value as DietPref)}
                    className="mt-1 flex h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                  >
                    <option value="balanced">Balanced</option>
                    <option value="high_protein">High Protein</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="keto">Low-Carb / Keto</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground">
                    Current Weight (kg)
                  </label>
                  <Input
                    type="number"
                    min={40}
                    max={180}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
              </div>

              <Button onClick={generateDietPlan} className="w-full lime-glow">
                <RefreshCw className="h-4 w-4" /> Generate Diet Plan
              </Button>

              <p className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5 text-orange shrink-0 mt-0.5" />
                General nutrition guidance only. Consult a registered dietitian for medical conditions.
              </p>
            </Card>

            <div className="lg:col-span-8 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground">Daily Calories</p>
                  <p className="text-2xl font-black text-lime">{totals.calories} kcal</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground">Protein</p>
                  <p className="text-2xl font-black">{totals.protein}g</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground">Carbs</p>
                  <p className="text-2xl font-black text-cyan">{totals.carbs}g</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground">Fats</p>
                  <p className="text-2xl font-black text-orange">{totals.fat}g</p>
                </Card>
              </div>

              <div className="space-y-3">
                {generatedPlan.map((meal) => (
                  <Card key={meal.slot} className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <Badge variant="secondary" className="mb-1.5">
                          {meal.slot}
                        </Badge>
                        <h3 className="font-bold text-base">{meal.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{meal.items}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-base text-lime">{meal.calories} kcal</p>
                        <p className="text-xs text-muted-foreground">
                          P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fat}g
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "qa" && (
          <Card className="w-full overflow-hidden flex flex-col border-border shadow-md">
            {/* Chat Header */}
            <div className="px-5 py-3.5 border-b border-border bg-muted/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-lime text-lime-fg flex items-center justify-center font-black text-sm">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold text-sm">FitSphere Smart Guide</p>
                  <p className="text-[11px] text-emerald-500 font-medium">
                    ● Instant Diet & Workout Answers
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  setChatHistory([
                    {
                      id: "welcome",
                      role: "guide",
                      text: "Hi! I'm your FitSphere Smart Guide. Pick any topic or question below to get instant, structured fitness and diet guidance.",
                    },
                  ])
                }
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </Button>
            </div>

            {/* Chat Messages */}
            <div className="p-5 space-y-4 h-[360px] overflow-y-auto bg-background/60">
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2.5 ${
                      msg.role === "user"
                        ? "bg-lime text-lime-fg font-semibold rounded-br-sm"
                        : "bg-muted border border-border text-foreground rounded-bl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.showContactLink && (
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lime text-lime-fg text-xs font-bold hover:brightness-105 transition-all"
                      >
                        <PhoneCall className="h-3.5 w-3.5" /> Go to Contact Page
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Clickable Question Chips Dock */}
            <div className="p-4 border-t border-border bg-muted/30 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  Tap a question to ask
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["All", "Diet & Macros", "Fat Loss", "Workouts", "Recovery"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setQaCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                        qaCategory === cat
                          ? "bg-lime text-lime-fg"
                          : "bg-card border border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {filteredQuestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAskQuestion(item)}
                    className="text-left text-xs px-3 py-2 rounded-xl border border-border bg-card hover:border-lime hover:bg-lime/5 transition-all cursor-pointer"
                  >
                    {item.question}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSendCustom} className="flex gap-2 pt-1">
                <Input
                  value={qaInput}
                  onChange={(e) => setQaInput(e.target.value)}
                  placeholder="Type your fitness, diet, or studio question..."
                  className="h-10 bg-card"
                />
                <Button type="submit" size="default">
                  <Send className="h-4 w-4" /> Send
                </Button>
              </form>

              <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 pt-1">
                <ShieldAlert className="h-3.5 w-3.5 text-orange shrink-0" />
                General fitness and nutrition guidance only — not medical advice.
              </p>
            </div>
          </Card>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
