"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Send,
} from "lucide-react";
import { IndiaIndoreMap } from "@/components/contact/IndiaIndoreMap";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  topic: z.string().min(1, "Select a topic"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const TOPICS = [
  "Free Gym Tour",
  "Membership Inquiry",
  "Personal Training",
  "Corporate Partnerships",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: "Free Gym Tour" },
  });

  const activeTopic = watch("topic");

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <PageBanner
          badge="VISIT & CONNECT"
          titlePrefix="Visit FitSphere"
          rotatingWords={["Flagship Studio", "Indore Hub", "Training Center"]}
          title=""
          description="Book a complimentary studio tour, meet our coaching team, or send us a direct message."
          rightSlot={
            <div className="flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full border border-border bg-card">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Open Today • 5:00 AM – 11:00 PM
            </div>
          }
        />

        {/* Main Content — Equal-height aligned columns */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Info Tiles + India SVG Map */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-lime text-xs font-bold uppercase">
                  <MapPin className="h-4 w-4" /> Location
                </div>
                <p className="font-bold text-sm">Vijay Nagar, AB Road</p>
                <p className="text-xs text-muted-foreground">Indore, Madhya Pradesh 452010</p>
              </Card>

              <Card className="p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-cyan text-xs font-bold uppercase">
                  <Clock className="h-4 w-4" /> Studio Hours
                </div>
                <p className="font-bold text-sm">Mon – Sun</p>
                <p className="text-xs text-muted-foreground">5:00 AM – 11:00 PM IST</p>
              </Card>

              <Card className="p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-orange text-xs font-bold uppercase">
                  <Phone className="h-4 w-4" /> Phone
                </div>
                <p className="font-bold text-sm">+91 731 402 8910</p>
                <p className="text-xs text-muted-foreground">Front Desk &amp; Tours</p>
              </Card>

              <Card className="p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold uppercase">
                  <Mail className="h-4 w-4" /> Email
                </div>
                <p className="font-bold text-sm">hello@fitsphere.ai</p>
                <p className="text-xs text-muted-foreground">Replies within 24 hrs</p>
              </Card>
            </div>

            {/* Real Interactive Leaflet Map of India & Indore */}
            <IndiaIndoreMap />
          </div>

          {/* Right: Contact Form */}
          <Card className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-black tracking-tight">Send Us a Message</h2>
              <p className="text-sm text-muted-foreground">
                Pick a topic below and our concierge team will respond within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2.5 text-emerald-500 font-bold">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Message Received!
                </div>
                <p className="text-sm text-muted-foreground">
                  Thank you for contacting FitSphere. A studio specialist will reach out to you shortly.
                </p>
                <Button size="sm" variant="secondary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setValue("topic", t)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          activeTopic === t
                            ? "bg-lime text-lime-fg border-lime"
                            : "bg-muted/50 border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Full Name</label>
                    <Input {...register("name")} placeholder="Aarav Mehta" />
                    {errors.name && (
                      <p className="text-xs text-red-500">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold">Email Address</label>
                    <Input {...register("email")} placeholder="you@domain.com" />
                    {errors.email && (
                      <p className="text-xs text-red-500">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">How can we help?</label>
                  <textarea
                    rows={5}
                    {...register("message")}
                    placeholder="Tell us about your fitness goals, preferred schedule, or questions..."
                    className="w-full rounded-xl border border-border bg-background p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-lime/50"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500">{errors.message.message}</p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full lime-glow font-bold">
                  <Send className="h-4 w-4" /> Send Message
                </Button>
              </form>
            )}
          </Card>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
