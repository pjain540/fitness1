"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const GALLERY_ITEMS = [
  {
    id: "g1",
    zone: "Strength Floor",
    title: "Olympic Lifting & Eleiko Racks",
    caption: "Calibrated plates, competition platforms & chalk stations.",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&h=750&fit=crop",
  },
  {
    id: "g2",
    zone: "Conditioning",
    title: "40m Turf & Sled Track",
    caption: "Assault AirBikes, Concept2 rowers & explosive sled lanes.",
    src: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1000&h=750&fit=crop",
  },
  {
    id: "g3",
    zone: "Strength Floor",
    title: "Dumbbell & Hypertrophy Bay",
    caption: "Custom dumbbells up to 60 kg with biomechanic machines.",
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1000&h=750&fit=crop",
  },
  {
    id: "g4",
    zone: "Community",
    title: "Small-Group Athletic Sessions",
    caption: "Coach-led hypertrophy and metabolic conditioning blocks.",
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1000&h=750&fit=crop",
  },
  {
    id: "g5",
    zone: "Recovery",
    title: "Mobility & Cold Plunge Lounge",
    caption: "Infrared sauna, percussive therapy & guided breathwork.",
    src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=1000&h=750&fit=crop",
  },
  {
    id: "g6",
    zone: "Conditioning",
    title: "Cardio Performance Deck",
    caption: "Heart-rate zoned treadmills and curved sprint trainers.",
    src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1000&h=750&fit=crop",
  },
];

const ZONES = ["All", "Strength Floor", "Conditioning", "Recovery", "Community"];

export function StudioGallery() {
  const [zone, setZone] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = GALLERY_ITEMS.filter(
    (item) => zone === "All" || item.zone === zone
  );

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section id="gallery" className="py-20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="default">THE SPACE</Badge>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Inside FitSphere Studio
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              Explore our training zones—filter by space and click any photo for a full-screen tour.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ZONES.map((z) => (
              <Button
                key={z}
                size="sm"
                variant={zone === z ? "default" : "outline"}
                onClick={() => {
                  setZone(z);
                  setLightboxIdx(null);
                }}
              >
                {z}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative h-64 rounded-2xl overflow-hidden border border-border text-left cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-lime">
                  {item.zone}
                </span>
                <h3 className="text-white font-bold text-base leading-snug">
                  {item.title}
                </h3>
                <p className="text-white/75 text-xs line-clamp-1">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Lightbox */}
        {activeItem && lightboxIdx !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
              }
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 mr-3 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="max-w-4xl w-full space-y-3 text-center">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="w-full max-h-[72vh] object-cover rounded-2xl border border-white/15"
              />
              <div>
                <p className="text-lime text-xs font-bold uppercase">{activeItem.zone}</p>
                <h3 className="text-white text-xl font-bold">{activeItem.title}</h3>
                <p className="text-white/70 text-sm">{activeItem.caption}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 ml-3 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
