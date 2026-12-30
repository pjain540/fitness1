"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Star, ShieldCheck, Flame, Users, Activity, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleLogo } from "@/components/ui/google-logo";

const STATS = [
  { label: "Active Members", value: "48,200+", icon: Users },
  { label: "Google Rating", value: "4.9 ★", icon: Star },
  { label: "90-Day Retention", value: "89%", icon: Flame },
  { label: "Certified Coaches", value: "35+", icon: Activity },
];

const ROTATING_WORDS = ["TRANSFORM", "DOMINATE", "OUTPERFORM"];

const HERO_IMG = "/images/hero-indian-gym.jpg";

const TILES = Array.from({ length: 16 }, (_, idx) => {
  const row = Math.floor(idx / 4);
  const col = idx % 4;
  // Deterministic shatter offsets per tile
  const dx = (col - 1.5) * 48 + ((idx % 3) - 1) * 18;
  const dy = (row - 1.5) * 52 + ((idx % 2 === 0 ? 1 : -1) * 20);
  const rot = (idx % 2 === 0 ? 1 : -1) * (12 + (idx % 5) * 7);
  return { idx, row, col, dx, dy, rot };
});

export function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0);
  const [shattered, setShattered] = useState(true);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(wordTimer);
  }, []);

  // Assemble on mount, then periodically shatter & reassemble
  useEffect(() => {
    const initialAssemble = setTimeout(() => setShattered(false), 350);
    const loop = setInterval(() => {
      setShattered(true);
      setTimeout(() => setShattered(false), 950);
    }, 6500);
    return () => {
      clearTimeout(initialAssemble);
      clearInterval(loop);
    };
  }, []);

  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24">
      {/* Animated ambient spotlight & architectural grid */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 h-[540px] w-[920px] rounded-full bg-lime/15 blur-[140px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.18]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-7"
        >
          {/* Trust Pill */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border bg-card/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold shadow-sm"
          >
            <span className="flex items-center gap-1.5">
              <GoogleLogo className="h-4 w-4" />
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" /> 4.9/5 Google
              </span>
            </span>
            <span className="text-border">|</span>
            <span className="flex items-center gap-1 text-emerald-500">
              <ShieldCheck className="h-3.5 w-3.5" /> 1,284 Verified Reviews
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-black tracking-tight leading-[0.98]">
            TRAIN SMARTER.{" "}
            <span className="inline-block min-w-[240px] sm:min-w-[380px] text-lime">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIdx]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block"
                >
                  {ROTATING_WORDS[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            EVERY SINGLE DAY.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Experience a dedicated strength-building floor, certified 1-on-1 coaches,
            custom diet planning, and a results-driven community built to keep you consistent.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/planner">
              <Button size="lg" className="lime-glow font-bold">
                Smart Diet Planner <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button size="lg" variant="outline">
                <Play className="h-4 w-4 text-lime" /> Explore Programs
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border">
            {STATS.map((st, idx) => {
              const Icon = st.icon;
              return (
                <motion.div
                  key={st.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 + idx * 0.08 }}
                  className="space-y-1"
                >
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                    <Icon className="h-3.5 w-3.5 text-lime" />
                    <span>{st.label}</span>
                  </div>
                  <p className="text-2xl font-black tracking-tight">{st.value}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="lg:col-span-6 relative">
          {/* Floating animated PR badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex absolute -top-4 -right-3 z-20 rounded-2xl bg-lime text-lime-fg px-3.5 py-2 shadow-xl items-center gap-2 font-black text-xs"
          >
            <Zap className="h-4 w-4" /> +20 kg Squat PR
          </motion.div>

          {/* 16-Tile Shatter & Reassemble Image Frame (Large, zero-distortion object-cover) */}
          <div
            onClick={() => {
              setShattered(true);
              setTimeout(() => setShattered(false), 750);
            }}
            title="Click to shatter & reassemble"
            className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl h-[420px] sm:h-[490px] w-full cursor-pointer"
          >
            <div className="grid grid-cols-4 grid-rows-4 w-full h-full">
              {TILES.map((tile) => (
                <motion.div
                  key={tile.idx}
                  initial={false}
                  animate={
                    shattered
                      ? {
                          x: tile.dx,
                          y: tile.dy,
                          rotate: tile.rot,
                          scale: 0.72,
                          opacity: 0.25,
                        }
                      : {
                          x: 0,
                          y: 0,
                          rotate: 0,
                          scale: 1,
                          opacity: 1,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 18,
                    delay: tile.idx * 0.02,
                  }}
                  className="relative w-full h-full overflow-hidden"
                >
                  <img
                    src={HERO_IMG}
                    alt=""
                    style={{
                      width: "400%",
                      height: "400%",
                      left: `-${tile.col * 100}%`,
                      top: `-${tile.row * 100}%`,
                    }}
                    className="absolute max-w-none object-cover object-top pointer-events-none"
                  />
                </motion.div>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

            {/* Top Floating Badge */}
            <div className="absolute top-4 left-4 glass-panel rounded-full px-3.5 py-1.5 flex items-center gap-2 z-10">
              <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
              <span className="text-xs font-bold text-white">Open Daily • 5 AM – 11 PM</span>
            </div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 left-4 right-4 glass-panel rounded-2xl p-3.5 space-y-1 z-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-lime">
                  Verified Member Result
                </span>
                <span className="text-[11px] text-white/80">12-Week Block</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white">
                &ldquo;Dropped 5.4 kg while adding +20 kg to my squat using the FitSphere Diet Planner &amp; 4-day split.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
