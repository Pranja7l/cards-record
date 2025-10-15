"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { MarriageRound, GameSettings } from "@/lib/types";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { Home, Edit, BarChart3, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MarriageScoreboardPage() {
  const router = useRouter();
  const [rounds, setRounds] = useState<MarriageRound[]>([]);
  const [settings, setSettings] = useState<GameSettings | null>(null);
  const [showAllRounds, setShowAllRounds] = useState(false);

  useEffect(() => {
    const savedRounds = JSON.parse(
      localStorage.getItem("marriageRounds") || "[]"
    );
    const savedSettings = JSON.parse(
      localStorage.getItem("marriageSettings") || "{}"
    );
    setRounds(savedRounds);
    setSettings(savedSettings);
  }, []);

  const getTotalMaal = () => {
    if (rounds.length === 0) return 0;
    const lastRound = rounds[rounds.length - 1];
    return lastRound.players.reduce((sum, p) => sum + p.maal, 0);
  };

  const getPlayerTotals = () => {
    if (rounds.length === 0) return [];

    const playerMap = new Map<
      string,
      { name: string; totalPoints: number; totalAmount: number }
    >();

    rounds.forEach((round) => {
      round.players.forEach((p) => {
        const existing = playerMap.get(p.id) || {
          name: p.name,
          totalPoints: 0,
          totalAmount: 0,
        };
        existing.totalPoints += p.points;
        existing.totalAmount += p.points * (settings?.pointRate || 5);
        playerMap.set(p.id, existing);
      });
    });

    return Array.from(playerMap.values()).sort(
      (a, b) => b.totalPoints - a.totalPoints
    );
  };

  const nextGame = () => {
    router.push("/marriage/play");
  };

  const editPrevious = () => {
    const updatedRounds = rounds.slice(0, -1);
    localStorage.setItem("marriageRounds", JSON.stringify(updatedRounds));
    router.push("/marriage/play");
  };

  const playerTotals = getPlayerTotals();
  const lastRound = rounds[rounds.length - 1];

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="sticky top-0 z-40 bg-gradient-to-r from-accent/90 to-accent backdrop-blur-lg border-b shadow-lg">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="w-10">
            <BarChart3 className="h-6 w-6 text-accent-foreground" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-accent-foreground">
              Score Board
            </h1>
            <p className="text-sm text-accent-foreground/80">
              {rounds.length} rounds played
            </p>
          </div>
          <Link href="/">
            <Button variant="secondary" size="sm" className="gap-2">
              <Home className="h-4 w-4" />
              Home
            </Button>
          </Link>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8 space-y-6">
        {lastRound && (
          <div className="glass-card overflow-hidden animate-fade-in">
            <div className="bg-accent/10 px-6 py-4 border-b flex items-center justify-between">
              <h2 className="font-semibold text-lg">
                Round {lastRound.roundNumber}
              </h2>
              <div className="text-sm">
                <span className="text-muted-foreground">Total Maal: </span>
                <span className="font-bold">{getTotalMaal()}</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-accent text-accent-foreground">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">
                      Player
                    </th>
                    {lastRound.players.map((p) => (
                      <th
                        key={p.id}
                        className="px-6 py-4 text-center font-semibold"
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-muted/50">
                    <td className="px-6 py-4 font-medium">Maal</td>
                    {lastRound.players.map((p) => (
                      <td key={p.id} className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-2">
                          {p.maal}
                          {p.name === lastRound.winner && (
                            <span className="text-xl">👑</span>
                          )}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-success/10 border-b">
                    <td className="px-6 py-4 font-medium">Points</td>
                    {lastRound.players.map((p) => (
                      <td
                        key={p.id}
                        className={`px-6 py-4 text-center font-bold text-lg ${
                          p.points >= 0 ? "text-success" : "text-destructive"
                        }`}
                      >
                        {p.points >= 0 ? "+" : ""}
                        {p.points}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-muted/50">
                    <td className="px-6 py-4 font-medium">
                      Amount (Rs. {settings?.pointRate}/pt)
                    </td>
                    {lastRound.players.map((p) => (
                      <td
                        key={p.id}
                        className={`px-6 py-4 text-center font-bold ${
                          p.points >= 0 ? "text-success" : "text-destructive"
                        }`}
                      >
                        {p.points >= 0 ? "+" : ""}
                        {p.points * (settings?.pointRate || 5)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="glass-card overflow-hidden">
          <div className="bg-accent text-accent-foreground px-6 py-4">
            <h2 className="font-semibold text-lg">Current Standings</h2>
          </div>

          <div className="divide-y">
            {playerTotals.map((player, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-6 ${
                  idx === 0 ? "bg-accent/10" : "hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`text-2xl font-bold w-12 h-12 rounded-full flex items-center justify-center ${
                      idx === 0
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{player.name}</div>
                    {idx === 0 && (
                      <div className="text-xs text-accent font-medium">
                        👑 Leading
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-3xl font-bold ${
                      idx === 0 ? "text-accent" : ""
                    }`}
                  >
                    {player.totalPoints}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Rs. {player.totalAmount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {rounds.length > 1 && (
          <Button
            variant="outline"
            className="w-full h-12 bg-transparent"
            onClick={() => setShowAllRounds(!showAllRounds)}
          >
            {showAllRounds ? (
              <ChevronUp className="h-4 w-4 mr-2" />
            ) : (
              <ChevronDown className="h-4 w-4 mr-2" />
            )}
            {showAllRounds ? "Hide" : "View"} All Rounds
          </Button>
        )}

        {showAllRounds && (
          <div className="glass-card overflow-hidden animate-fade-in">
            <div className="bg-accent text-accent-foreground px-6 py-4">
              <h2 className="font-semibold text-lg">Round by Round</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Round</th>
                    {playerTotals.map((p, idx) => (
                      <th
                        key={idx}
                        className="px-6 py-4 text-center font-semibold"
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rounds.map((round) => (
                    <tr
                      key={round.roundNumber}
                      className="border-b hover:bg-muted/50"
                    >
                      <td className="px-6 py-4 font-medium">
                        #{round.roundNumber}
                      </td>
                      {round.players.map((p) => (
                        <td
                          key={p.id}
                          className={`px-6 py-4 text-center font-semibold ${
                            p.points >= 0 ? "text-success" : "text-destructive"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1">
                            {p.points >= 0 ? "+" : ""}
                            {p.points}
                            {p.name === round.winner && (
                              <span className="text-xs">👑</span>
                            )}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={editPrevious}
            disabled={rounds.length === 0}
            className="gap-2 bg-transparent h-14"
          >
            <Edit className="h-5 w-5" />
            Edit Previous
          </Button>
          <Button
            size="lg"
            onClick={nextGame}
            className="bg-accent hover:bg-accent/90 h-14 text-base"
          >
            Next Round →
          </Button>
        </div>
      </div>

      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </main>
  );
}
