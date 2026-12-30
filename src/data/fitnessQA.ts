export interface QAItem {
  id: string;
  category: "Diet & Macros" | "Fat Loss" | "Workouts" | "Recovery";
  question: string;
  answer: string;
}

export const FITNESS_QA: QAItem[] = [
  {
    id: "q1",
    category: "Fat Loss",
    question: "How can I lose 5 kg safely in 3 months?",
    answer:
      "Losing 5 kg in 12 weeks (~0.4 kg/week) is a realistic pace. Maintain a 400–500 kcal daily deficit, eat 1.6–2.0g protein per kg bodyweight to preserve muscle, walk 8,000–10,000 steps daily, and strength train 3–4 times per week.",
  },
  {
    id: "q2",
    category: "Diet & Macros",
    question: "How much protein do I actually need per day?",
    answer:
      "For active individuals aiming for fat loss or muscle gain, 1.6g to 2.2g of protein per kg of target bodyweight is ideal. For example, a 75 kg athlete should aim for roughly 120g–165g of protein spread across 3–4 meals.",
  },
  {
    id: "q3",
    category: "Diet & Macros",
    question: "What are the best vegetarian high-protein foods?",
    answer:
      "Top vegetarian protein sources include low-fat paneer (18g/100g), 0% Greek yogurt (10g/100g), tofu (12–15g/100g), tempeh (19g/100g), lentils + quinoa, roasted edamame, soy chunks, and whey or pea protein isolate.",
  },
  {
    id: "q4",
    category: "Diet & Macros",
    question: "What should I eat before and after a workout?",
    answer:
      "Pre-workout (60–90 min before): easily digestible carbs + moderate protein (e.g., banana + whey shake, or oats + yogurt). Post-workout (within 2 hours): 30–45g protein + complex carbs (e.g., chicken/tofu with rice or potatoes) to replenish glycogen and support recovery.",
  },
  {
    id: "q5",
    category: "Diet & Macros",
    question: "What can I use instead of whey protein powder?",
    answer:
      "Whole-food swaps for 1 scoop of whey (~25g protein) include 200g–250g Greek yogurt, 150g low-fat cottage cheese/paneer, 4 egg whites + 1 whole egg, 120g cooked chicken breast, or 1 scoop of pea/soy protein isolate.",
  },
  {
    id: "q6",
    category: "Workouts",
    question: "What are good alternatives if the barbell squat rack is busy?",
    answer:
      "Swap barbell back squats for Dumbbell Goblet Squats (great for core & depth), Bulgarian Split Squats (high quad/glute stimulus with lighter weights), Leg Press, or Hack Squat Machine.",
  },
  {
    id: "q7",
    category: "Workouts",
    question: "How many days a week should a beginner lift weights?",
    answer:
      "Start with 3 full-body strength sessions per week (e.g., Mon / Wed / Fri) for 40–50 minutes. This gives each muscle group 48 hours to recover while building consistent technique and habit.",
  },
  {
    id: "q8",
    category: "Fat Loss",
    question: "Why did my weight stop dropping even though I eat less?",
    answer:
      "Weight loss plateaus happen due to water retention (stress, salty meals, sore muscles), underestimated snack/oil calories, or lower daily movement (NEAT). Track cooking oils/drinks for 7 days, keep steps above 8,000, and evaluate weekly averages rather than single-day weigh-ins.",
  },
  {
    id: "q9",
    category: "Recovery",
    question: "How do I know if I should take a rest or recovery day?",
    answer:
      "Take an active recovery day (light walking + mobility) if you slept under 6 hours for multiple nights, feel persistent joint aches, or notice your warm-up weights feeling unusually heavy.",
  },
  {
    id: "q10",
    category: "Recovery",
    question: "How much water should I drink daily?",
    answer:
      "A practical baseline is 35 ml per kg of bodyweight (around 2.5–3.2 liters/day for most adults), plus an extra 500 ml for every hour of intense sweating during training.",
  },
  {
    id: "q11",
    category: "Workouts",
    question: "Where is FitSphere located & how can I contact you?",
    answer:
      "Our flagship studio is at Vijay Nagar, AB Road, Indore, MP 452010 (open daily 5:00 AM – 11:00 PM IST). Call +91 731 402 8910, email hello@fitsphere.ai, or visit the Contact page to book a free studio tour.",
  },
];

const KEYWORD_RULES: { keywords: string[]; qaId?: string; customAnswer?: string; showContactLink?: boolean }[] = [
  { keywords: ["lose", "5 kg", "fat", "weight loss", "slim"], qaId: "q1" },
  { keywords: ["how much protein", "protein need", "daily protein"], qaId: "q2" },
  { keywords: ["veg", "vegetarian", "paneer", "tofu"], qaId: "q3" },
  { keywords: ["before", "after", "pre", "post"], qaId: "q4" },
  { keywords: ["whey", "powder", "supplement"], qaId: "q5" },
  { keywords: ["squat", "rack", "busy", "alternative", "replace"], qaId: "q6" },
  { keywords: ["beginner", "days", "week", "start"], qaId: "q7" },
  { keywords: ["plateau", "stop dropping", "stuck"], qaId: "q8" },
  { keywords: ["rest", "recovery", "sore", "sleep"], qaId: "q9" },
  { keywords: ["water", "drink", "hydration"], qaId: "q10" },
  { keywords: ["contact", "location", "address", "indore", "phone", "call", "email", "hours", "timing"], qaId: "q11", showContactLink: true },
  {
    keywords: ["price", "cost", "fee", "membership", "plan", "charges"],
    customAnswer:
      "Our plans start at ₹999/mo (Starter), ₹1,999/mo (Pro), and ₹3,499/mo (Elite), with 20% savings on annual plans. Contact us for a free studio tour!",
    showContactLink: true,
  },
];

export function findFitnessAnswer(query: string): {
  text: string;
  showContactLink?: boolean;
} {
  const q = query.toLowerCase().trim();
  const exact = FITNESS_QA.find((item) => item.question.toLowerCase() === q);
  if (exact) {
    return { text: exact.answer, showContactLink: exact.id === "q11" };
  }

  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => q.includes(kw))) {
      if (rule.customAnswer) {
        return { text: rule.customAnswer, showContactLink: rule.showContactLink };
      }
      const found = FITNESS_QA.find((item) => item.id === rule.qaId);
      if (found) {
        return { text: found.answer, showContactLink: rule.showContactLink };
      }
    }
  }

  return {
    text: "I don't have an exact answer for that yet, but our Indore team can help! Call +91 731 402 8910, email hello@fitsphere.ai (Vijay Nagar, AB Road, Indore • 5 AM–11 PM), or visit our Contact page.",
    showContactLink: true,
  };
}
