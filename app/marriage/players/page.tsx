"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { v4 as uuidv4 } from "uuid";
import type { Player } from "@/lib/types";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft, Users, Trash2 } from "lucide-react";
import Link from "next/link";

export default function PlayerSetupPage() {
  const router = useRouter();
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    const defaultPlayers = Array.from({ length: 2 }, (_, i) => ({
      id: uuidv4(),
      name: "",
      maal: 0,
      seen: false,
      isWinner: false,
    }));
    setPlayers(defaultPlayers);
  }, []);

  const updatePlayer = (id: string, value: string) => {
    setPlayers(players.map((p) => (p.id === id ? { ...p, name: value } : p)));
  };

  const addPlayer = () => {
    if (players.length < 8) {
      setPlayers([
        ...players,
        {
          id: uuidv4(),
          name: "",
          maal: 0,
          seen: false,
          isWinner: false,
        },
      ]);
    }
  };

  const removePlayer = (id: string) => {
    if (players.length > 2) {
      setPlayers(players.filter((p) => p.id !== id));
    }
  };

  const startGame = () => {
    const validPlayers = players.filter((p) => p.name.trim() !== "");
    if (validPlayers.length < 2) {
      alert("Enter at least 2 player names!");
      return;
    }
    localStorage.setItem("marriagePlayers", JSON.stringify(validPlayers));
    router.push("/marriage/play");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Link href="/marriage/settings" className="fixed top-4 left-4 z-50">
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
            Add Players
          </h1>
          <p className="text-muted-foreground">
            Enter 2-8 players for the game
          </p>
        </div>

        <div className="glass-card p-6 space-y-3 animate-slide-up">
          {players.map((p, i) => (
            <div key={p.id} className="flex gap-3 items-center group">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-semibold text-accent text-sm">
                {i + 1}
              </div>
              <Input
                value={p.name}
                onChange={(e) => updatePlayer(p.id, e.target.value)}
                placeholder={`Player ${i + 1} name`}
                className="flex-1 h-11 text-base"
              />
              {players.length > 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removePlayer(p.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}

          {players.length < 8 && (
            <Button
              variant="outline"
              onClick={addPlayer}
              className="w-full h-11 border-dashed bg-transparent text-sm"
            >
              + Add Another Player
            </Button>
          )}

          <div className="pt-4">
            <Button
              onClick={startGame}
              className="w-full h-12 text-base bg-accent hover:bg-accent/90"
            >
              Start Game →
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground pt-2">
            💡 Dublee option is available for 4 or more players only
          </p>
        </div>
      </div>
    </main>
  );
}
