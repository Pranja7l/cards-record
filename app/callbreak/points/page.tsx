"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type {
  CallBreakPlayer,
  CallBreakSettings,
  CallBreakRound,
} from "@/lib/types";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowLeft, Home, Target } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CallBreakPointsPage() {
  const router = useRouter();
  const [players, setPlayers] = useState<CallBreakPlayer[]>([]);
  const [settings, setSettings] = useState<CallBreakSettings | null>(null);
  const [currentRound, setCurrentRound] = useState(1);
  const [currentGame, setCurrentGame] = useState(1);
  const [calls, setCalls] = useState<{ [key: string]: number }>({});
  const [handsWon, setHandsWon] = useState<{ [key: string]: number }>({});
  const [rounds, setRounds] = useState<CallBreakRound[]>([]);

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
    const savedRounds = JSON.parse(
      localStorage.getItem("callBreakRounds") || "[]"
    );
    setPlayers(savedPlayers);
    setSettings(savedSettings);
    setCalls(savedCalls);
    setCurrentRound(savedRound);
    setCurrentGame(savedGame);
    setRounds(savedRounds);
  }, []);

  const selectHands = (playerId: string, hands: number) => {
    setHandsWon({ ...handsWon, [playerId]: hands });
  };

  const calculateScores = () => {
    const allHandsSelected = players.every((p) => handsWon[p.id] !== undefined);
    if (!allHandsSelected) {
      alert("Please select hands won for all players!");
      return;
    }

    const totalHands = Object.values(handsWon).reduce((sum, h) => sum + h, 0);

    if (totalHands !== 13) {
      alert(`Total hands must equal 13, but current total is ${totalHands}`);
      return;
    }

    const scores: { [key: string]: number } = {};
    players.forEach((p) => {
      const call = calls[p.id];
      const won = handsWon[p.id];
      if (won >= call) {
        scores[p.id] = call * (settings?.rate || 10) + (won - call);
      } else {
        scores[p.id] = -call * (settings?.rate || 10);
      }
    });

    const newRound: CallBreakRound = {
      roundNumber: currentRound,
      calls,
      handsWon,
      scores,
    };

    const updatedRounds = [...rounds, newRound];
    setRounds(updatedRounds);
    localStorage.setItem("callBreakRounds", JSON.stringify(updatedRounds));

    router.push("/callbreak/scoreboard");
  };

  const totalCalls = Object.values(calls).reduce((sum, call) => sum + call, 0);
  const totalPoints = Object.values(handsWon).reduce((sum, h) => sum + h, 0);
  const roundsPerGame = settings?.roundsPerGame || 5;
  const gamesPerMatch = settings?.gamesPerMatch || 4;
  const totalRounds = roundsPerGame * gamesPerMatch;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="sticky top-0 z-40 bg-gradient-to-r from-accent/90 to-accent backdrop-blur-lg border-b shadow-lg">
        <div className="container max-w-4xl mx-auto px-3 py-3 flex items-center justify-between">
          <Link href="/callbreak/calls">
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
              <Target className="h-5 w-5" />
              Game Points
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
              Total Calls
            </div>
            <div className="text-2xl font-bold text-accent">{totalCalls}</div>
          </div>
          <div className="glass-card p-3">
            <div className="text-xs text-muted-foreground mb-1">
              Total Hands
            </div>
            <div
              className={`text-2xl font-bold ${
                totalPoints === 13 ? "text-success" : ""
              }`}
            >
              {totalPoints} / 13
            </div>
          </div>
        </div>

        <div className="glass-card p-3 text-center border-accent/20">
          <p className="text-xs text-muted-foreground">
            🎯 Enter the actual number of hands each player won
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
                  <div>
                    <h3 className="text-base font-bold">{player.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      Called: {calls[player.id]} hands
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Won</div>
                  <div className="text-xl font-bold text-accent">
                    {handsWon[player.id] !== undefined
                      ? handsWon[player.id]
                      : "-"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((num) => (
                  <Button
                    key={num}
                    variant={
                      handsWon[player.id] === num ? "default" : "outline"
                    }
                    className={`h-10 w-[calc(14.28%-0.4rem)] min-w-[45px] text-sm font-bold transition-all ${
                      handsWon[player.id] === num
                        ? "bg-accent hover:bg-accent/90 shadow-lg scale-105"
                        : "hover:bg-accent/10"
                    }`}
                    onClick={() => selectHands(player.id, num)}
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {totalPoints !== 13 && totalPoints > 0 && (
          <div className="glass-card p-3 text-center border-destructive/50 bg-destructive/5">
            <p className="text-xs text-destructive font-medium">
              ⚠️ Total hands must equal 13 (currently {totalPoints})
            </p>
          </div>
        )}

        <Button
          onClick={calculateScores}
          className="w-full h-12 text-base bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-lg"
          disabled={totalPoints !== 13}
        >
          Calculate Scores & View Scoreboard →
        </Button>
      </div>

      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </main>
  );
}
