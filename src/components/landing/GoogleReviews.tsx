import React from "react";
import { Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GoogleLogo } from "@/components/ui/google-logo";

const REVIEWS = [
  {
    name: "Riya Sharma",
    time: "2 weeks ago",
    rating: 5,
    avatar: "/images/reviewer-1.jpg",
    text: "Cleanest strength floor in Indore. The vegetarian diet planner and Coach Neha's squat cues helped me drop 6 kg while hitting a 100 kg squat PR.",
  },
  {
    name: "Kabir Verma",
    time: "1 month ago",
    rating: 5,
    avatar: "/images/reviewer-2.jpg",
    text: "Zero waiting for racks even at 6 PM, super helpful coaches, and the stretching corner is great after heavy leg days.",
  },
  {
    name: "Ananya Rao",
    time: "3 weeks ago",
    rating: 5,
    avatar: "/images/trainer-3.jpg",
    text: "Joined as a complete beginner and never felt intimidated. Three full-body sessions a week completely fixed my lower-back stiffness.",
  },
  {
    name: "Rohan Deshmukh",
    time: "1 week ago",
    rating: 5,
    avatar: "/images/reviewer-4.jpg",
    text: "Worth every rupee. Transparent pricing, well-maintained equipment, and trainers who actually track your progressive overload.",
  },
];

const BREAKDOWN = [
  { stars: "5★", pct: 92 },
  { stars: "4★", pct: 6 },
  { stars: "3★", pct: 2 },
];

export function GoogleReviews() {
  return (
    <section id="reviews" className="py-20 border-t border-border bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="success">
              <ShieldCheck className="h-3.5 w-3.5" /> VERIFIED GOOGLE REVIEWS
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Trusted by Thousands of Athletes
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <span>Certified Coaches • Transparent Pricing • No Lock-In Contracts</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Google Summary Card */}
          <Card className="lg:col-span-4 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <GoogleLogo className="h-6 w-6" />
                <span className="font-bold text-sm">Google Rating</span>
              </div>
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-5xl font-black tracking-tight">4.9</span>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on 1,284 verified reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-6 font-semibold">{row.stars}</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{row.pct}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Review Cards */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {REVIEWS.map((rev) => (
              <Card key={rev.name} className="p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.avatar}
                        alt={rev.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-bold text-sm">{rev.name}</p>
                        <p className="text-[11px] text-muted-foreground">{rev.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="h-3.5 w-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-emerald-500">
                  ✓ Verified Google Review
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
