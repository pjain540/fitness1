"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface PageBannerProps {
  badge: string;
  titlePrefix?: string;
  rotatingWords?: string[];
  title: string;
  description: string;
  rightSlot?: React.ReactNode;
}

export function PageBanner({
  badge,
  titlePrefix,
  rotatingWords,
  title,
  description,
  rightSlot,
}: PageBannerProps) {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (!rotatingWords || rotatingWords.length <= 1) return;
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % rotatingWords.length);
    }, 2600);
    return () => clearInterval(id);
  }, [rotatingWords]);

  return (
    <section className="relative overflow-hidden border-b border-border py-12 sm:py-16">
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[320px] w-[680px] rounded-full bg-lime/12 blur-[120px]"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 flex flex-wrap items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl space-y-3"
        >
          <Badge variant="default">{badge}</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {titlePrefix && <span>{titlePrefix} </span>}
            {rotatingWords && rotatingWords.length > 0 && (
              <span className="inline-block text-lime">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIdx]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.32 }}
                    className="inline-block"
                  >
                    {rotatingWords[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            )}{" "}
            {title}
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            {description}
          </p>
        </motion.div>

        {rightSlot && <div>{rightSlot}</div>}
      </div>
    </section>
  );
}
