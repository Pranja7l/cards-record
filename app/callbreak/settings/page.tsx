"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import type { CallBreakSettings } from "@/lib/types";
import { SpadeIcon } from "@/app/components/spade-icon";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CallBreakSettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<CallBreakSettings>({
    rate: 10,
    rounds: 5,
    doubleNegative: false,
  });

  const saveAndNext = () => {
    localStorage.setItem("callBreakSettings", JSON.stringify(settings));
    router.push("/callbreak/players");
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
          <CardTitle className="text-2xl">Call Break Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="rate">Rate per Point</Label>
            <Input
              id="rate"
              type="number"
              value={settings.rate}
              onChange={(e) =>
                setSettings({ ...settings, rate: Number(e.target.value) })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rounds">Number of Rounds</Label>
            <Input
              id="rounds"
              type="number"
              min={1}
              max={13}
              value={settings.rounds}
              onChange={(e) =>
                setSettings({ ...settings, rounds: Number(e.target.value) })
              }
            />
          </div>

          <div className="flex items-center space-x-3 p-4 rounded-lg bg-secondary">
            <Checkbox
              id="doubleNegative"
              checked={settings.doubleNegative}
              onCheckedChange={(val) =>
                setSettings({ ...settings, doubleNegative: !!val })
              }
            />
            <Label htmlFor="doubleNegative" className="cursor-pointer">
              Double pay on negative total points
            </Label>
          </div>

          <Button onClick={saveAndNext} className="w-full" size="lg">
            Continue
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
