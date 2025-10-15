"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { CallBreakSettings } from "@/lib/types";
import { SpadeIcon } from "@/app/components/spade-icon";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft, Zap, Trophy, Gamepad2 } from "lucide-react";
import Link from "next/link";

export default function CallBreakSettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<CallBreakSettings>({
    rate: 10,
    rounds: 5,
    doubleNegative: false,
    enablePayments: false,
    payment1st: 0,
    payment2nd: 5,
    payment3rd: 10,
    payment4th: 15,
    gamesPerMatch: 4,
    roundsPerGame: 5,
  });

  const saveAndNext = () => {
    localStorage.setItem("callBreakSettings", JSON.stringify(settings));
    router.push("/callbreak/players");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Link href="/" className="fixed top-4 left-4 z-50">
        <Button variant="ghost" size="icon" className="hover:bg-accent/10">
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </Link>

      <div className="container max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
            <SpadeIcon className="w-8 h-8 text-accent" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Call Break Settings
          </h1>
          <p className="text-muted-foreground">Configure your game rules</p>
        </div>

        <div className="glass-card p-6 space-y-6 animate-slide-up">
          {/* Basic Settings */}
          <div className="space-y-2">
            <Label
              htmlFor="rate"
              className="text-sm font-semibold flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-accent" />
              Rate per Point (Rs.)
            </Label>
            <Input
              id="rate"
              type="number"
              value={settings.rate}
              onChange={(e) =>
                setSettings({ ...settings, rate: Number(e.target.value) })
              }
              className="h-11"
            />
          </div>

          <div className="glass-card p-4 bg-accent/5 border-accent/20 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Gamepad2 className="w-4 h-4 text-accent" />
              <Label className="text-sm font-semibold">Games & Rounds</Label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gamesPerMatch" className="text-xs">
                  Games per Match
                </Label>
                <Input
                  id="gamesPerMatch"
                  type="number"
                  min={1}
                  max={10}
                  value={settings.gamesPerMatch}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      gamesPerMatch: Number(e.target.value),
                    })
                  }
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="roundsPerGame" className="text-xs">
                  Rounds per Game
                </Label>
                <Input
                  id="roundsPerGame"
                  type="number"
                  min={1}
                  max={13}
                  value={settings.roundsPerGame}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      roundsPerGame: Number(e.target.value),
                    })
                  }
                  className="h-10"
                />
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Total rounds: {settings.gamesPerMatch * settings.roundsPerGame}(
              {settings.gamesPerMatch} games × {settings.roundsPerGame} rounds)
            </p>
          </div>

          <div className="glass-card p-4 bg-accent/5 border-accent/20">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label
                  htmlFor="doubleNegative"
                  className="text-sm font-semibold cursor-pointer"
                >
                  Double Negative Penalty
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Players with negative total points pay double
                </p>
              </div>
              <Switch
                id="doubleNegative"
                checked={settings.doubleNegative}
                onCheckedChange={(val) =>
                  setSettings({ ...settings, doubleNegative: !!val })
                }
                className="data-[state=checked]:bg-accent"
              />
            </div>
          </div>

          <div className="glass-card p-4 bg-accent/5 border-accent/20 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label
                  htmlFor="enablePayments"
                  className="text-sm font-semibold cursor-pointer flex items-center gap-2"
                >
                  <Trophy className="w-4 h-4 text-accent" />
                  Position-Based Payments
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Lower positions pay winner based on rank
                </p>
              </div>
              <Switch
                id="enablePayments"
                checked={settings.enablePayments}
                onCheckedChange={(val) =>
                  setSettings({ ...settings, enablePayments: !!val })
                }
                className="data-[state=checked]:bg-accent"
              />
            </div>

            {settings.enablePayments && (
              <div className="space-y-3 pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Amount each position pays to 1st place:
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="payment2nd" className="text-xs">
                      2nd Place
                    </Label>
                    <Input
                      id="payment2nd"
                      type="number"
                      min={0}
                      value={settings.payment2nd}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          payment2nd: Number(e.target.value),
                        })
                      }
                      className="h-9 text-sm"
                      placeholder="5"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="payment3rd" className="text-xs">
                      3rd Place
                    </Label>
                    <Input
                      id="payment3rd"
                      type="number"
                      min={0}
                      value={settings.payment3rd}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          payment3rd: Number(e.target.value),
                        })
                      }
                      className="h-9 text-sm"
                      placeholder="10"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="payment4th" className="text-xs">
                      4th Place
                    </Label>
                    <Input
                      id="payment4th"
                      type="number"
                      min={0}
                      value={settings.payment4th}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          payment4th: Number(e.target.value),
                        })
                      }
                      className="h-9 text-sm"
                      placeholder="15"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Winner receives: Rs.{" "}
                  {settings.payment2nd +
                    settings.payment3rd +
                    settings.payment4th}
                </p>
              </div>
            )}
          </div>

          <Button
            onClick={saveAndNext}
            className="w-full h-12 text-base bg-accent hover:bg-accent/90"
          >
            Continue →
          </Button>
        </div>
      </div>
    </main>
  );
}
