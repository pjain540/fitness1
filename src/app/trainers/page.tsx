"use client";

import React, { useState } from "react";
import { Star, Video, MapPin, CheckCircle2, Calendar } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { TRAINERS } from "@/data/mockData";
import type { Trainer } from "@/types";

export default function TrainersPage() {
  const [modeFilter, setModeFilter] = useState<"all" | "online" | "offline">("all");
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [confirmedMsg, setConfirmedMsg] = useState<string | null>(null);

  const filtered = TRAINERS.filter(
    (t) => modeFilter === "all" || t.modes.includes(modeFilter)
  );

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrainer || !guestName.trim() || !guestEmail.trim()) return;
    setConfirmedMsg(
      `Trial consultation booked with ${selectedTrainer.name} at ${selectedSlot}!`
    );
    setSelectedTrainer(null);
    setGuestName("");
    setGuestEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <PageBanner
        badge="CERTIFIED COACHES"
        titlePrefix="Meet Our Elite"
        rotatingWords={["Trainers", "Coaches", "Specialists"]}
        title=""
        description="Work 1-on-1 in-person or online with strength, conditioning, and sports rehab specialists."
        rightSlot={
          <div className="flex gap-2">
            {(["all", "online", "offline"] as const).map((m) => (
              <Button
                key={m}
                size="sm"
                variant={modeFilter === m ? "default" : "outline"}
                onClick={() => setModeFilter(m)}
                className="capitalize"
              >
                {m}
              </Button>
            ))}
          </div>
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 space-y-10">

        {confirmedMsg && (
          <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0" /> {confirmedMsg}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((tr) => (
            <Card key={tr.id} className="overflow-hidden">
              <div className="grid sm:grid-cols-12">
                <img
                  src={tr.avatar}
                  alt={tr.name}
                  className="sm:col-span-5 h-64 sm:h-full w-full object-cover object-top"
                />
                <CardContent className="sm:col-span-7 p-5 sm:p-6 pt-5 sm:pt-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-xl">{tr.name}</h2>
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                        <Star className="h-3.5 w-3.5 fill-amber-400" /> {tr.rating} ({tr.reviewsCount})
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-lime">{tr.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{tr.bio}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tr.certifications.map((c) => (
                        <Badge key={c} variant="secondary" className="text-[10px]">
                          {c}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
                      <span className="flex items-center gap-1">
                        <Video className="h-3.5 w-3.5" /> Online
                      </span>
                      {tr.modes.includes("offline") && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" /> In-Gym
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border flex items-center justify-between">
                    <div>
                      <span className="text-xl font-black">
                        ₹{tr.hourlyRate.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-muted-foreground">/session</span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedTrainer(tr);
                        setSelectedSlot(tr.availableSlots[0]);
                      }}
                    >
                      <Calendar className="h-3.5 w-3.5" /> Book Trial
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Booking Modal */}
        {selectedTrainer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <Card className="max-w-md w-full p-6 space-y-4">
              <h3 className="text-xl font-black">
                Book Consultation with {selectedTrainer.name}
              </h3>
              <form onSubmit={handleBook} className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">Your Name</label>
                  <Input
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">Email</label>
                  <Input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="alex@domain.com"
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {selectedTrainer.availableSlots.map((slot) => (
                      <Button
                        key={slot}
                        type="button"
                        size="sm"
                        variant={selectedSlot === slot ? "default" : "outline"}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setSelectedTrainer(null)}>
                    Cancel
                  </Button>
                  <Button type="submit">Confirm Request</Button>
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
