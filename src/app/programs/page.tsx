"use client";

import React, { useState } from "react";
import { Search, Dumbbell, Clock, Flame } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EXERCISES, INITIAL_ROUTINES } from "@/data/mockData";
import type { Exercise } from "@/types";

export default function ProgramsPage() {
  const [search, setSearch] = useState("");
  const [muscleFilter, setMuscleFilter] = useState("all");
  const [equipFilter, setEquipFilter] = useState("all");
  const [selectedEx, setSelectedEx] = useState<Exercise | null>(null);

  const filteredExercises = EXERCISES.filter((ex) => {
    const matchSearch = ex.name.toLowerCase().includes(search.toLowerCase());
    const matchMuscle = muscleFilter === "all" || ex.muscleGroup === muscleFilter;
    const matchEquip = equipFilter === "all" || ex.equipment === equipFilter;
    return matchSearch && matchMuscle && matchEquip;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <PageBanner
        badge="TRAINING PROGRAMS"
        titlePrefix="Structured"
        rotatingWords={["Programs", "Protocols", "Workouts"]}
        title="& Exercise Library"
        description="Explore science-backed training splits and filter our exercise catalog by muscle group and equipment."
        rightSlot={
          <div className="flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-full border border-border bg-card shadow-sm">
            <Dumbbell className="h-4 w-4 text-lime" />
            <span>{INITIAL_ROUTINES.length} Signature Splits • {EXERCISES.length} Exercises</span>
          </div>
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 space-y-14">

        {/* Featured Protocols */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black tracking-tight">Signature Training Splits</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {INITIAL_ROUTINES.map((rt) => (
              <Card key={rt.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="orange">{rt.category}</Badge>
                    <span className="text-xs text-muted-foreground capitalize">
                      {rt.difficulty}
                    </span>
                  </div>
                  <CardTitle className="pt-2">{rt.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-lime" /> {rt.durationMin} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5 text-orange" /> ~{rt.estimatedCalories} kcal
                    </span>
                    <span className="flex items-center gap-1">
                      <Dumbbell className="h-3.5 w-3.5 text-cyan" /> {rt.exercises.length} exercises
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Exercise Catalog */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight">Exercise Directory</h2>
              <p className="text-sm text-muted-foreground">
                Click any movement to inspect form cues and execution steps.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search exercises..."
                className="pl-9"
              />
            </div>
            <select
              value={muscleFilter}
              onChange={(e) => setMuscleFilter(e.target.value)}
              className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="all">All Muscle Groups</option>
              <option value="chest">Chest</option>
              <option value="back">Back</option>
              <option value="legs">Legs</option>
              <option value="shoulders">Shoulders</option>
              <option value="arms">Arms</option>
              <option value="core">Core</option>
              <option value="full_body">Full Body</option>
              <option value="cardio">Cardio</option>
            </select>
            <select
              value={equipFilter}
              onChange={(e) => setEquipFilter(e.target.value)}
              className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="all">All Equipment</option>
              <option value="barbell">Barbell</option>
              <option value="dumbbell">Dumbbell</option>
              <option value="cable">Cable</option>
              <option value="kettlebell">Kettlebell</option>
              <option value="bodyweight">Bodyweight</option>
              <option value="cardio_machine">Cardio Machine</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExercises.map((ex) => (
              <Card key={ex.id} className="overflow-hidden flex flex-col">
                <img
                  src={ex.videoThumbnail}
                  alt={ex.name}
                  className="h-44 w-full object-cover object-top"
                />
                <CardContent className="p-3.5 sm:p-4 pt-3.5 sm:pt-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="capitalize">
                        {ex.muscleGroup.replace("_", " ")}
                      </Badge>
                      <span className="text-xs text-muted-foreground capitalize">
                        {ex.difficulty}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg">{ex.name}</h3>
                    <p className="text-xs text-muted-foreground capitalize">
                      {ex.equipment.replace("_", " ")} • {ex.defaultSets} sets × {ex.defaultReps}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedEx(ex)}
                    className="w-full"
                  >
                    View Form & Instructions
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Modal */}
        {selectedEx && (
          <div
            onClick={() => setSelectedEx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <Card
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full p-4 sm:p-5 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <Badge variant="default" className="capitalize">
                    {selectedEx.muscleGroup.replace("_", " ")}
                  </Badge>
                  <h3 className="text-2xl font-black mt-2">{selectedEx.name}</h3>
                  <p className="text-xs text-muted-foreground capitalize mt-0.5">
                    {selectedEx.equipment.replace("_", " ")} • {selectedEx.difficulty} • {selectedEx.defaultSets} sets × {selectedEx.defaultReps}
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSelectedEx(null)}>
                  Close
                </Button>
              </div>
              <img
                src={selectedEx.videoThumbnail}
                alt={selectedEx.name}
                className="h-64 sm:h-72 w-full object-cover object-top rounded-2xl border border-border"
              />
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase text-muted-foreground">
                  Execution Steps
                </p>
                <ul className="list-disc pl-5 text-sm space-y-1.5">
                  {selectedEx.instructions.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedEx.formCues.map((cue) => (
                  <Badge key={cue} variant="cyan">
                    {cue}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
