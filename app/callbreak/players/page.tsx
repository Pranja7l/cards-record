"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CallBreakPlayer } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft, Users } from "lucide-react";
import Link from "next/link";

export default function CallBreakPlayerSetup() {
  const router = useRouter();
  const [players, setPlayers] = useState<CallBreakPlayer[]>([]);

  useEffect(() => {
    const defaultPlayers = Array.from({ length: 4 }, () => ({
      id: uuidv4(),
      name: "",
      calls: [],
      points: [],
      total: 0,
    }));
    setPlayers(defaultPlayers);
  }, []);

  const updatePlayerName = (id: string, name: string) => {
    setPlayers(players.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const startGame = () => {
    const filledPlayers = players.filter((p) => p.name.trim() !== "");
    if (filledPlayers.length !== 4) {
      alert("Exactly 4 players are required for Call Break!");
      return;
    }
    localStorage.setItem("callBreakPlayers", JSON.stringify(filledPlayers));
    localStorage.setItem("callBreakCurrentRound", "1");
    localStorage.setItem("callBreakCurrentGame", "1");
    localStorage.setItem("callBreakRounds", "[]");
    localStorage.setItem("callBreakCurrentCalls", "{}");
    router.push("/callbreak/calls");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Link href="/callbreak/settings" className="fixed top-4 left-4 z-50">
        <Button variant="ghost" size="icon" className="hover:bg-accent/10">
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </Link>

      <div className="container max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
            <Users className="w-8 h-8 text-accent" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Add 4 Players
          </h1>
          <p className="text-muted-foreground">
            Call Break requires exactly 4 players
          </p>
        </div>

        <div className="glass-card p-6 space-y-3 animate-slide-up">
          {players.map((p, i) => (
            <div key={p.id} className="flex gap-3 items-center">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-semibold text-accent text-sm">
                {i + 1}
              </div>
              <Input
                value={p.name}
                onChange={(e) => updatePlayerName(p.id, e.target.value)}
                placeholder={`Player ${i + 1} name`}
                className="flex-1 h-11 text-base"
              />
            </div>
          ))}

          <div className="pt-4">
            <Button
              onClick={startGame}
              className="w-full h-12 text-base bg-accent hover:bg-accent/90"
            >
              Start Game →
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
