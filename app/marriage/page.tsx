"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import type { GameSettings } from "@/lib/types";
import { SpadeIcon } from "@/app/components/spade-icon";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft } from "lucide-react";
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
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <Link href="/" className="absolute top-6 left-6">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </Link>

      <Card className="w-full max-w-md animate-fade-in">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <SpadeIcon className="w-10 h-10 text-accent" />
          </div>
          <CardTitle className="text-2xl">Marriage Game Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="pointRate">Point Rate</Label>
            <Input
              id="pointRate"
              type="number"
              value={settings.pointRate}
              onChange={(e) =>
                updateSetting("pointRate", Number(e.target.value))
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Game Mode</Label>
            <div className="flex gap-3">
              <Button
                variant={settings.murder ? "default" : "outline"}
                onClick={() => toggleExclusive("murder")}
                className="flex-1"
              >
                Murder
              </Button>
              <Button
                variant={settings.kidnap ? "default" : "outline"}
                onClick={() => toggleExclusive("kidnap")}
                className="flex-1"
              >
                Kidnap
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="seenPoint">Seen Point</Label>
              <Input
                id="seenPoint"
                type="number"
                value={settings.seenPoint}
                onChange={(e) =>
                  updateSetting("seenPoint", Number(e.target.value))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unseenPoint">Unseen Point</Label>
              <Input
                id="unseenPoint"
                type="number"
                value={settings.unseenPoint}
                onChange={(e) =>
                  updateSetting("unseenPoint", Number(e.target.value))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dubleeBonus">Dublee Bonus</Label>
              <Input
                id="dubleeBonus"
                type="number"
                value={settings.dubleeBonus}
                onChange={(e) =>
                  updateSetting("dubleeBonus", Number(e.target.value))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="foulPoint">Foul Point</Label>
              <Input
                id="foulPoint"
                type="number"
                value={settings.foulPoint}
                onChange={(e) =>
                  updateSetting("foulPoint", Number(e.target.value))
                }
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={resetSettings}
              className="flex-1 bg-transparent"
            >
              Reset
            </Button>
            <Button onClick={saveAndNext} className="flex-1">
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
