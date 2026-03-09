"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";

const weatherData = {
  current: {
    location: "Karnal, Haryana",
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    wind: 12,
    feelsLike: 30,
  },
  forecast: [
    { day: "Today", high: 32, low: 22, condition: "sunny", rain: 10 },
    { day: "Tomorrow", high: 30, low: 21, condition: "cloudy", rain: 40 },
    { day: "Wed", high: 28, low: 20, condition: "rainy", rain: 80 },
    { day: "Thu", high: 29, low: 21, condition: "cloudy", rain: 30 },
    { day: "Fri", high: 31, low: 22, condition: "sunny", rain: 5 },
  ],
  advisory: [
    {
      title: "Irrigation Advisory",
      message: "Reduce irrigation for next 2 days due to expected rainfall.",
      type: "info",
    },
    {
      title: "Pest Alert",
      message:
        "High humidity may increase pest activity. Monitor crops closely.",
      type: "warning",
    },
    {
      title: "Harvesting Window",
      message: "Good conditions for wheat harvesting on Thursday-Friday.",
      type: "success",
    },
  ],
};

function WeatherIcon({
  condition,
  size = "md",
}: {
  condition: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-10 w-10",
    lg: "h-16 w-16",
  };

  const iconClass = sizeClasses[size];

  switch (condition) {
    case "sunny":
      return <Sun className={`${iconClass} text-chart-4`} />;
    case "cloudy":
      return <Cloud className={`${iconClass} text-muted-foreground`} />;
    case "rainy":
      return <CloudRain className={`${iconClass} text-chart-3`} />;
    default:
      return <Sun className={`${iconClass} text-chart-4`} />;
  }
}

export default function WeatherPage() {
  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link href="/" className="rounded-full p-2 hover:bg-muted">
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Link>
          <div>
            <h1 className="font-semibold text-foreground">Weather Forecast</h1>
            <p className="text-xs text-muted-foreground">
              {weatherData.current.location}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-md px-4 py-6">
        {/* Current Weather */}
        <Card className="mb-6 overflow-hidden shadow-sm">
          <div className="bg-gradient-to-br from-primary/20 to-chart-3/10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Now</p>
                <p className="text-5xl font-bold text-foreground">
                  {weatherData.current.temperature}°
                </p>
                <p className="mt-1 text-lg text-muted-foreground">
                  {weatherData.current.condition}
                </p>
              </div>
              <WeatherIcon condition="cloudy" size="lg" />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-chart-3" />
                <div>
                  <p className="text-xs text-muted-foreground">Humidity</p>
                  <p className="font-medium text-foreground">
                    {weatherData.current.humidity}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Wind</p>
                  <p className="font-medium text-foreground">
                    {weatherData.current.wind} km/h
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-chart-5" />
                <div>
                  <p className="text-xs text-muted-foreground">Feels</p>
                  <p className="font-medium text-foreground">
                    {weatherData.current.feelsLike}°
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 5-Day Forecast */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">5-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weatherData.forecast.map((day, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <WeatherIcon condition={day.condition} size="sm" />
                    <span className="w-20 font-medium text-foreground">
                      {day.day}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm">
                      <Droplets className="h-3 w-3 text-chart-3" />
                      <span className="text-muted-foreground">{day.rain}%</span>
                    </div>
                    <div className="text-right text-sm">
                      <span className="font-medium text-foreground">
                        {day.high}°
                      </span>
                      <span className="text-muted-foreground">
                        {" "}
                        / {day.low}°
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Farming Advisories */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Farming Advisories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weatherData.advisory.map((item, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg p-3 ${
                    item.type === "warning"
                      ? "bg-chart-4/10"
                      : item.type === "success"
                        ? "bg-primary/10"
                        : "bg-chart-3/10"
                  }`}
                >
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Navigation />
    </main>
  );
}
