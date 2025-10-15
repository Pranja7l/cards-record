"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { CallBreakPlayer, CallBreakSettings } from "@/lib/types";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft, Home, Phone } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CallBreakCallsPage() {
  const router = useRouter();
  const [players, setPlayers] = useState<CallBreakPlayer[]>([]);
  const [settings, setSettings] = useState<CallBreakSettings | null>(null);
  const [currentRound, setCurrentRound] = useState(1);
  const [currentGame, setCurrentGame] = useState(1);
  const [calls, setCalls] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const savedPlayers = JSON.parse(
      localStorage.getItem("callBreakPlayers") || "[]"
    );
    const savedSettings = JSON.parse(
      localStorage.getItem("callBreakSettings") || "{}"
    );
    const savedCalls = JSON.parse(
      localStorage.getItem("callBreakCurrentCalls") || "{}"
    );
    const savedRound = JSON.parse(
      localStorage.getItem("callBreakCurrentRound") || "1"
    );
    const savedGame = JSON.parse(
      localStorage.getItem("callBreakCurrentGame") || "1"
    );
    setPlayers(savedPlayers);
    setSettings(savedSettings);
    setCalls(savedCalls);
    setCurrentRound(savedRound);
    setCurrentGame(savedGame);
  }, []);

  const selectCall = (playerId: string, call: number) => {
    setCalls({ ...calls, [playerId]: call });
  };

  const proceedToPoints = () => {
    const allCallsSelected = players.every((p) => calls[p.id] !== undefined);
    if (!allCallsSelected) {
      alert("Please select calls for all players!");
      return;
    }

    localStorage.setItem("callBreakCurrentCalls", JSON.stringify(calls));
    router.push("/callbreak/points");
  };

  const totalCalls = Object.values(calls).reduce((sum, call) => sum + call, 0);
  const roundsPerGame = settings?.roundsPerGame || 5;
  const gamesPerMatch = settings?.gamesPerMatch || 4;
  const totalRounds = roundsPerGame * gamesPerMatch;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="sticky top-0 z-40 bg-gradient-to-r from-accent/90 to-accent backdrop-blur-lg border-b shadow-lg">
        <div className="container max-w-4xl mx-auto px-3 py-3 flex items-center justify-between">
          <Link href="/callbreak/players">
            <Button
              variant="ghost"
              size="icon"
              className="text-accent-foreground hover:bg-accent-foreground/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="text-xl font-bold text-accent-foreground flex items-center gap-2 justify-center">
              <Phone className="h-5 w-5" />
              Game Calls
            </h1>
            <p className="text-xs text-accent-foreground/80">
              Game {currentGame} / {gamesPerMatch} • Round {currentRound} /{" "}
              {totalRounds}
            </p>
          </div>
          <Link href="/">
            <Button
              variant="secondary"
              size="sm"
              className="gap-1 text-xs px-2"
            >
              <Home className="h-3 w-3" />
              Home
            </Button>
          </Link>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-3 py-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card p-3">
            <div className="text-xs text-muted-foreground mb-1">
              Round Number
            </div>
            <div className="text-2xl font-bold text-accent">{currentRound}</div>
          </div>
          <div className="glass-card p-3">
            <div className="text-xs text-muted-foreground mb-1">
              Total Calls
            </div>
            <div className="text-2xl font-bold">{totalCalls} Hands</div>
          </div>
        </div>

        <div className="glass-card p-3 text-center border-accent/20">
          <p className="text-xs text-muted-foreground">
            📞 Select the number of hands each player thinks they'll win
          </p>
        </div>

        <div className="space-y-3">
          {players.map((player, idx) => (
            <div key={player.id} className="glass-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-sm font-bold text-accent">
                    {idx + 1}
                  </div>
                  <h3 className="text-base font-bold">{player.name}</h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Call</div>
                  <div className="text-xl font-bold text-accent">
                    {calls[player.id] !== undefined ? calls[player.id] : "-"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <Button
                    key={num}
                    variant={calls[player.id] === num ? "default" : "outline"}
                    className={`h-10 w-[calc(20%-0.4rem)] min-w-[50px] text-base font-bold transition-all ${
                      calls[player.id] === num
                        ? "bg-accent hover:bg-accent/90 shadow-lg scale-105"
                        : "hover:bg-accent/10"
                    }`}
                    onClick={() => selectCall(player.id, num)}
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Button
          onClick={proceedToPoints}
          className="w-full h-12 text-base bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-lg"
          disabled={!players.every((p) => calls[p.id] !== undefined)}
        >
          Proceed to Game Points →
        </Button>
      </div>

      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </main>
  );
}
