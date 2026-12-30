import React from "react";
import Link from "next/link";
import { Mail, Phone, Dumbbell } from "lucide-react";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-lime text-lime-fg flex items-center justify-center">
                <Dumbbell className="h-5 w-5" />
              </div>
              <div>
                <span className="font-black text-lg tracking-tight block leading-none">
                  FITSPHERE
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  India
                </span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Strength, conditioning, smart diet planning, and recovery studio built for daily consistency.
            </p>

            <div className="space-y-2 text-xs text-muted-foreground pt-1">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-lime shrink-0" />
                <span>hello@fitsphere.ai</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-lime shrink-0" />
                <span>+91 731 402 8910</span>
              </p>
            </div>
          </div>

          {/* Studio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1.5">
              <h4 className="font-bold text-sm">Studio</h4>
              <div className="h-0.5 w-6 bg-lime rounded-full" />
            </div>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>Vijay Nagar — AB Road</li>
              <li>Indore, Madhya Pradesh</li>
              <li>Open 5:00 AM – 11:00 PM</li>
              <li>Free Parking &amp; Metro</li>
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1.5">
              <h4 className="font-bold text-sm">Programs</h4>
              <div className="h-0.5 w-6 bg-lime rounded-full" />
            </div>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link href="/programs" className="hover:text-foreground transition-colors">
                  Strength &amp; Hypertrophy
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-foreground transition-colors">
                  Metabolic Conditioning
                </Link>
              </li>
              <li>
                <Link href="/planner" className="hover:text-foreground transition-colors">
                  Smart Diet Planner
                </Link>
              </li>
              <li>
                <Link href="/trainers" className="hover:text-foreground transition-colors">
                  1-on-1 Personal Training
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1.5">
              <h4 className="font-bold text-sm">Explore</h4>
              <div className="h-0.5 w-6 bg-lime rounded-full" />
            </div>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link href="/#gallery" className="hover:text-foreground transition-colors">
                  Studio Gallery
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-foreground transition-colors">
                  Google Reviews
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-foreground transition-colors">
                  Memberships
                </Link>
              </li>
              <li>
                <Link href="/planner" className="hover:text-foreground transition-colors">
                  Fitness Q&amp;A
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1.5">
              <h4 className="font-bold text-sm">Connect</h4>
              <div className="h-0.5 w-6 bg-lime rounded-full" />
            </div>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Book Free Tour
                </Link>
              </li>
              <li>
                <Link href="/trainers" className="hover:text-foreground transition-colors">
                  Our Trainers
                </Link>
              </li>
            </ul>
            <div className="flex items-center gap-2 pt-1">
              {SOCIALS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="h-9 w-9 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-lime hover:border-lime hover:-translate-y-0.5 transition-all duration-200"
                >
                  {item.svg}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} FitSphere. All rights reserved in India.</p>
          <p>Indore Flagship Studio • Strength &amp; Nutrition</p>
        </div>
      </div>
    </footer>
  );
}
