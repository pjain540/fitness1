import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/landing/HeroSection";
import { ContinuousImageSlider } from "@/components/landing/ContinuousImageSlider";
import { InteractiveTools } from "@/components/landing/InteractiveTools";
import { StudioGallery } from "@/components/landing/StudioGallery";
import { GoogleReviews } from "@/components/landing/GoogleReviews";
import { ShowcaseSections } from "@/components/landing/ShowcaseSections";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ContinuousImageSlider />
        <InteractiveTools />
        <StudioGallery />
        <GoogleReviews />
        <ShowcaseSections />
      </main>
      <SiteFooter />
    </div>
  );
}
