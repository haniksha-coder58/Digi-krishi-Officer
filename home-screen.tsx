"use client";

import Link from "next/link";
import { MessageSquare, Mic, Camera, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function HomeScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center px-4 pb-24 pt-8">
      {/* Logo and Title */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Sprout className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-balance text-2xl font-bold text-foreground">
          Digi-Krishi Officer
        </h1>
        <p className="mt-2 max-w-xs text-pretty text-sm text-muted-foreground">
          AI-based Farmer Query Support & Advisory System
        </p>
      </div>

      {/* Feature Illustration */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        <FeatureIcon icon="wheat" label="Crops" />
        <FeatureIcon icon="droplet" label="Irrigation" />
        <FeatureIcon icon="sun" label="Weather" />
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm space-y-4">
        <Card className="overflow-hidden border-primary/20 shadow-md transition-shadow hover:shadow-lg">
          <Link href="/query?mode=text">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Ask via Text</h3>
                <p className="text-sm text-muted-foreground">
                  Type your question in any language
                </p>
              </div>
            </CardContent>
          </Link>
        </Card>

        <Card className="overflow-hidden border-primary/20 shadow-md transition-shadow hover:shadow-lg">
          <Link href="/query?mode=voice">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/30">
                <Mic className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Ask via Voice</h3>
                <p className="text-sm text-muted-foreground">
                  Speak your question for quick help
                </p>
              </div>
            </CardContent>
          </Link>
        </Card>

        <Card className="overflow-hidden border-primary/20 shadow-md transition-shadow hover:shadow-lg">
          <Link href="/query?mode=image">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-chart-4/20">
                <Camera className="h-6 w-6 text-chart-4" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Upload Image</h3>
                <p className="text-sm text-muted-foreground">
                  Detect crop diseases from photos
                </p>
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 grid w-full max-w-sm grid-cols-3 gap-3">
        <QuickStat value="24/7" label="Support" />
        <QuickStat value="10+" label="Languages" />
        <QuickStat value="Free" label="Service" />
      </div>
    </div>
  );
}

function FeatureIcon({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-card shadow-sm">
        {icon === "wheat" && (
          <svg
            className="h-7 w-7 text-primary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2v20M12 6c-2 0-4 1.5-4 4s2 4 4 4M12 6c2 0 4 1.5 4 4s-2 4-4 4M12 14c-2 0-4 1.5-4 4M12 14c2 0 4 1.5 4 4" />
          </svg>
        )}
        {icon === "droplet" && (
          <svg
            className="h-7 w-7 text-chart-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
        )}
        {icon === "sun" && (
          <svg
            className="h-7 w-7 text-chart-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        )}
      </div>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

function QuickStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-card p-3 shadow-sm">
      <span className="text-lg font-bold text-primary">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
