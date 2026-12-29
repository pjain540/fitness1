"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import indiaMap from "@svg-maps/india";
import { Navigation, Car, Plus, Minus } from "lucide-react";

interface SvgLocation {
  id: string;
  name: string;
  path: string;
}

export function IndiaIndoreMap() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || resolvedTheme === "dark";
  const locations = (indiaMap as { locations: SvgLocation[]; viewBox: string }).locations;

  const accentColor = isDark ? "#c8ff00" : "#65a30d";
  const pinInner = isDark ? "#090a0f" : "#ffffff";

  return (
    <div className="relative flex-1 min-h-[380px] w-full rounded-2xl overflow-hidden border border-border bg-slate-100 dark:bg-[#0c1018] flex items-center justify-center select-none transition-colors duration-300">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-lime/15 blur-[90px]" />

      <svg
        viewBox="0 0 612 696"
        className="w-full h-full max-h-[360px] p-3 transition-transform duration-300"
        style={{ transform: `scale(${zoom})` }}
        aria-label="Map of India highlighting Indore, Madhya Pradesh"
      >
        {locations.map((loc) => {
          const isMP = loc.id === "mp";
          const isHovered = hoveredState === loc.id;

          const fill = isMP
            ? isDark
              ? "rgba(200, 255, 0, 0.22)"
              : "rgba(132, 204, 22, 0.28)"
            : isHovered
            ? isDark
              ? "#283548"
              : "#cbd5e1"
            : isDark
            ? "#1b2434"
            : "#e2e8f0";

          const stroke = isMP
            ? accentColor
            : isDark
            ? "#475569"
            : "#94a3b8";

          return (
            <path
              key={loc.id}
              d={loc.path}
              onMouseEnter={() => setHoveredState(loc.id)}
              onMouseLeave={() => setHoveredState(null)}
              fill={fill}
              stroke={stroke}
              strokeWidth={isMP ? 1.8 : 0.7}
              className="transition-colors duration-200 cursor-pointer"
            >
              <title>{loc.name}</title>
            </path>
          );
        })}

        {/* Indore, MP Pin */}
        <g transform="translate(178, 372)">
          <circle cx="0" cy="0" r="24" fill={accentColor} fillOpacity="0.22" />
          <circle cx="0" cy="0" r="12" fill={accentColor} fillOpacity="0.38" />
          <path
            d="M0 -24 C-10 -24 -18 -15 -18 -6 C-18 8 0 22 0 22 C0 22 18 8 18 -6 C18 -15 10 -24 0 -24 Z"
            fill={accentColor}
            stroke={pinInner}
            strokeWidth="2.5"
          />
          <circle cx="0" cy="-6" r="5" fill={pinInner} />
        </g>

        {/* Indore Callout */}
        <g transform="translate(204, 344)">
          <rect
            x="0"
            y="0"
            width="148"
            height="42"
            rx="8"
            fill={isDark ? "#0f172a" : "#ffffff"}
            stroke={accentColor}
            strokeWidth="1.4"
          />
          <text
            x="12"
            y="17"
            fill={isDark ? "#c8ff00" : "#4d7c0f"}
            fontSize="12"
            fontWeight="800"
          >
            INDORE, MP
          </text>
          <text
            x="12"
            y="33"
            fill={isDark ? "#e2e8f0" : "#334155"}
            fontSize="10.5"
            fontWeight="500"
          >
            FitSphere Flagship Studio
          </text>
        </g>
      </svg>

      {/* Top Left Info Pill */}
      <div className="absolute top-3 left-3 bg-card/95 backdrop-blur-md border border-border rounded-xl px-3.5 py-2 shadow-lg">
        <p className="font-bold text-xs">FitSphere India • Indore</p>
        <p className="text-[11px] text-muted-foreground">
          4.9 ★ (1,284 Google Reviews)
        </p>
      </div>

      {/* Bottom Right Zoom Controls */}
      <div className="absolute bottom-3 right-3 flex flex-col gap-1 bg-card/95 border border-border rounded-xl p-1 shadow-lg">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
          className="p-1.5 rounded-lg hover:bg-muted cursor-pointer"
          aria-label="Zoom in"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.15).toFixed(2)))}
          className="p-1.5 rounded-lg hover:bg-muted cursor-pointer"
          aria-label="Zoom out"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom Left Badges */}
      <div className="absolute bottom-3 left-3 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lime text-lime-fg text-xs font-bold shadow-md">
          <Navigation className="h-3.5 w-3.5" /> Vijay Nagar, Indore
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card/95 border border-border text-xs font-semibold">
          <Car className="h-3.5 w-3.5 text-cyan" /> Free Parking
        </span>
      </div>
    </div>
  );
}
