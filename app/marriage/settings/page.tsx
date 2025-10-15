"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { GameSettings } from "@/lib/types";
import { SpadeIcon } from "@/app/components/spade-icon";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export default function MarriageSettingsPage() {
  const router = useRouter();

  const [settings, setSettings] = useState<GameSettings>({
    pointRate: 10,
    murder: false,
    kidnap: false,
    seenPoint: 3,
    unseenPoint: 10,
    dubleeBonus: 5,
    foulPoint: 10,
  });

  const updateSetting = (key: keyof GameSettings, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  const toggleExclusive = (key: "murder" | "kidnap") => {
    setSettings({
      ...settings,
      murder: key === "murder" ? !settings.murder : false,
      kidnap: key === "kidnap" ? !settings.kidnap : false,
    });
  };

  const resetSettings = () => {
    setSettings({
      pointRate: 10,
      murder: false,
      kidnap: false,
      seenPoint: 3,
      unseenPoint: 10,
      dubleeBonus: 5,
      foulPoint: 10,
    });
  };

  const saveAndNext = () => {
    localStorage.setItem("marriageSettings", JSON.stringify(settings));
    router.push("/marriage/players");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <Link href="/" className="fixed top-6 left-6 z-50">
        <Button variant="ghost" size="icon" className="hover:bg-accent/10">
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </Link>

      <div className="container max-w-2xl mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6">
            <SpadeIcon className="w-10 h-10 text-accent" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Marriage Settings
          </h1>
          <p className="text-muted-foreground text-lg">
            Configure your game preferences
          </p>
        </div>

        <div className="glass-card p-8 space-y-8 animate-slide-up">
          {/* Point Rate */}
          <div className="space-y-3">
            <Label
              htmlFor="pointRate"
              className="text-base font-semibold flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              Point Rate (Rs.)
            </Label>
            <Input
              id="pointRate"
              type="number"
              value={settings.pointRate}
              onChange={(e) =>
                updateSetting("pointRate", Number(e.target.value))
              }
              className="text-lg h-12"
            />
          </div>

          {/* Game Mode */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Game Mode</Label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => toggleExclusive("murder")}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  settings.murder
                    ? "border-accent bg-accent/10 shadow-lg shadow-accent/20"
                    : "border-border hover:border-accent/50"
                }`}
              >
                <div className="text-lg font-semibold">🗡️ Murder</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Unseen player won't be counted
                </div>
              </button>
              <button
                onClick={() => toggleExclusive("kidnap")}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  settings.kidnap
                    ? "border-accent bg-accent/10 shadow-lg shadow-accent/20"
                    : "border-border hover:border-accent/50"
                }`}
              >
                <div className="text-lg font-semibold">👤 Kidnap</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Winner kidnaps unseen maal
                </div>
              </button>
            </div>
          </div>

          {/* Points Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="seenPoint" className="text-sm font-medium">
                Seen Point
              </Label>
              <Input
                id="seenPoint"
                type="number"
                value={settings.seenPoint}
                onChange={(e) =>
                  updateSetting("seenPoint", Number(e.target.value))
                }
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unseenPoint" className="text-sm font-medium">
                Unseen Point
              </Label>
              <Input
                id="unseenPoint"
                type="number"
                value={settings.unseenPoint}
                onChange={(e) =>
                  updateSetting("unseenPoint", Number(e.target.value))
                }
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dubleeBonus" className="text-sm font-medium">
                Dublee Bonus
              </Label>
              <Input
                id="dubleeBonus"
                type="number"
                value={settings.dubleeBonus}
                onChange={(e) =>
                  updateSetting("dubleeBonus", Number(e.target.value))
                }
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="foulPoint" className="text-sm font-medium">
                Foul Point
              </Label>
              <Input
                id="foulPoint"
                type="number"
                value={settings.foulPoint}
                onChange={(e) =>
                  updateSetting("foulPoint", Number(e.target.value))
                }
                className="h-11"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            <Button
              variant="outline"
              onClick={resetSettings}
              className="flex-1 h-12 text-base bg-transparent"
            >
              Reset to Default
            </Button>
            <Button
              onClick={saveAndNext}
              className="flex-1 h-12 text-base bg-accent hover:bg-accent/90"
            >
              Continue →
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
