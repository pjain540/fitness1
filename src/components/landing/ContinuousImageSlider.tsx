"use client";

import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const SLIDES = [
  {
    title: "Free Weights & Strength Floor",
    tag: "Strength",
    src: "/images/hero-indian-gym.jpg",
  },
  {
    title: "Barbell & Squat Zone",
    tag: "Power",
    src: "/images/gym-squats.jpg",
  },
  {
    title: "Dumbbell & Bench Bay",
    tag: "Muscle",
    src: "/images/gym-dumbbells.jpg",
  },
  {
    title: "1-on-1 Personal Coaching",
    tag: "Coaching",
    src: "/images/gym-coaching.jpg",
  },
  {
    title: "Battle Ropes & Kettlebells",
    tag: "HIIT",
    src: "/images/gym-ropes.jpg",
  },
  {
    title: "Cardio & Spin Zone",
    tag: "Cardio",
    src: "/images/gym-cardio.jpg",
  },
];

export function ContinuousImageSlider() {
  const track = [...SLIDES, ...SLIDES];

  return (
    <section className="py-14 border-t border-border overflow-hidden bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-7 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <Badge variant="default">LIVE ATMOSPHERE</Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Built For Peak Performance
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Every zone built for real progress — from heavy lifts to active recovery
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          className="flex gap-5 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
        >
          {track.map((slide, idx) => (
            <div
              key={`${slide.title}-${idx}`}
              className="group relative w-[280px] sm:w-[340px] h-[210px] rounded-2xl overflow-hidden border border-border shrink-0 bg-card shadow-sm"
            >
              <img
                src={slide.src}
                alt={slide.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-lime block">
                    {slide.tag}
                  </span>
                  <p className="text-white font-bold text-sm sm:text-base">
                    {slide.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
