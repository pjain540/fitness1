"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, X, RotateCcw, ShieldAlert, PhoneCall, Send } from "lucide-react";
import { FITNESS_QA, findFitnessAnswer, type QAItem } from "@/data/fitnessQA";

export function FloatingGuideWidget() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<string>("All");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { id: string; role: "user" | "guide"; text: string; showContactLink?: boolean }[]
  >([
    {
      id: "welcome",
      role: "guide",
      text: "Hi! Need quick diet or workout answers? Tap a question or type below.",
    },
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const filtered = FITNESS_QA.filter(
    (q) => category === "All" || q.category === category
  );

  const askQuestion = (item: QAItem) => {
    setMessages((prev) => [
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

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const reply = findFitnessAnswer(input);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: input },
      {
        id: `g-${Date.now() + 1}`,
        role: "guide",
        text: reply.text,
        showContactLink: reply.showContactLink,
      },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[340px] sm:w-[390px] rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-4 py-3 border-b border-border bg-muted/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-lime text-lime-fg flex items-center justify-center">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="font-bold text-sm leading-none">FitSphere Guide</p>
                <p className="text-[11px] text-emerald-500 font-medium mt-0.5">
                  ● Instant Q&A Assistant
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setMessages([
                    {
                      id: "welcome",
                      role: "guide",
                      text: "Hi! Need quick diet or workout answers? Tap any question below.",
                    },
                  ])
                }
                aria-label="Reset chat"
                className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="p-3.5 space-y-3 h-64 overflow-y-auto bg-background/60">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed space-y-2 ${
                    m.role === "user"
                      ? "bg-lime text-lime-fg font-semibold rounded-br-sm"
                      : "bg-muted border border-border rounded-bl-sm"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.showContactLink && (
                    <Link
                      href="/contact"
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-lime text-lime-fg text-[11px] font-bold hover:brightness-105"
                    >
                      <PhoneCall className="h-3 w-3" /> Contact Page
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Questions Dock */}
          <div className="p-3 border-t border-border bg-muted/30 space-y-2.5">
            <div className="flex flex-wrap gap-1">
              {["All", "Diet & Macros", "Fat Loss", "Workouts", "Recovery"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold cursor-pointer ${
                    category === cat
                      ? "bg-lime text-lime-fg"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-1.5 max-h-28 overflow-y-auto pr-1">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => askQuestion(item)}
                  className="text-left text-[11px] px-2.5 py-1.5 rounded-lg border border-border bg-card hover:border-lime transition-colors cursor-pointer"
                >
                  {item.question}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex gap-1.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 h-9 rounded-xl border border-border bg-card px-3 text-xs focus:outline-none focus:ring-2 focus:ring-lime/50"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="h-9 px-3 rounded-xl bg-lime text-lime-fg flex items-center justify-center font-bold text-xs cursor-pointer hover:brightness-105"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="flex items-center justify-between gap-2 pt-1">
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <ShieldAlert className="h-3 w-3 text-orange shrink-0" />
                General fitness &amp; diet guidance only.
              </p>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-lime text-lime-fg text-[11px] font-bold hover:brightness-105 transition-all shrink-0"
              >
                <PhoneCall className="h-3 w-3" /> Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Floating Launcher Button with Slow Blink / Pulse Highlight */}
      <div className="relative">
        {!open && (
          <motion.span
            animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full bg-lime/60"
          />
        )}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Open FitSphere Guide"
          className="relative h-14 w-14 rounded-full bg-lime text-lime-fg shadow-xl lime-glow flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          {!open && (
            <motion.span
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-orange border-2 border-background"
            />
          )}
        </button>
      </div>
    </div>
  );
}
