"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type {
  CallBreakRound,
  CallBreakSettings,
  CallBreakPlayer,
} from "@/lib/types";
import { ThemeToggle } from "@/app/components/theme-toggle";
import {
  Home,
  Trophy,
  Edit,
  Trash2,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Coins,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CallBreakScoreboardPage() {
  const router = useRouter();
  const [rounds, setRounds] = useState<CallBreakRound[]>([]);
  const [settings, setSettings] = useState<CallBreakSettings | null>(null);
  const [players, setPlayers] = useState<CallBreakPlayer[]>([]);
  const [showAllRounds, setShowAllRounds] = useState(false);
  const [currentGame, setCurrentGame] = useState(1);

  useEffect(() => {
    const savedRounds = JSON.parse(
      localStorage.getItem("callBreakRounds") || "[]"
    );
    const savedSettings = JSON.parse(
      localStorage.getItem("callBreakSettings") || "{}"
    );
    const savedPlayers = JSON.parse(
      localStorage.getItem("callBreakPlayers") || "[]"
    );
    const savedGame = JSON.parse(
      localStorage.getItem("callBreakCurrentGame") || "1"
    );
    setRounds(savedRounds);
    setSettings(savedSettings);
    setPlayers(savedPlayers);
    setCurrentGame(savedGame);
  }, []);

  const getPlayerTotals = () => {
    const totals: { [key: string]: { name: string; total: number } } = {};

    players.forEach((p) => {
      totals[p.id] = { name: p.name, total: 0 };
    });

    rounds.forEach((round) => {
      Object.entries(round.scores).forEach(([playerId, score]) => {
        if (totals[playerId]) {
          totals[playerId].total += score;
        }
      });
    });

    return Object.entries(totals)
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => b.total - a.total);
  };

  const calculatePayments = () => {
    if (!settings?.enablePayments) return null;

    const totals = getPlayerTotals();
    const payments: { [key: string]: number } = {};

    totals.forEach((player) => {
      payments[player.id] = 0;
    });

    // Winner receives payments from all others
    if (totals.length >= 2) payments[totals[0].id] += settings.payment2nd;
    if (totals.length >= 3) payments[totals[0].id] += settings.payment3rd;
    if (totals.length >= 4) payments[totals[0].id] += settings.payment4th;

    // Others pay to winner
    if (totals.length >= 2) payments[totals[1].id] -= settings.payment2nd;
    if (totals.length >= 3) payments[totals[2].id] -= settings.payment3rd;
    if (totals.length >= 4) payments[totals[3].id] -= settings.payment4th;

    return payments;
  };

  const nextRound = () => {
    const roundsPerGame = settings?.roundsPerGame || 5;
    const gamesPerMatch = settings?.gamesPerMatch || 4;
    const totalRounds = roundsPerGame * gamesPerMatch;

    if (rounds.length % roundsPerGame === 0 && rounds.length < totalRounds) {
      const nextGame = currentGame + 1;
      localStorage.setItem("callBreakCurrentGame", JSON.stringify(nextGame));
      setCurrentGame(nextGame);
    }

    const currentRound = rounds.length + 1;
    if (currentRound > totalRounds) {
      return;
    }
    localStorage.setItem("callBreakCurrentRound", JSON.stringify(currentRound));
    localStorage.setItem("callBreakCurrentCalls", JSON.stringify({}));
    router.push("/callbreak/calls");
  };

  const editPrevious = () => {
    if (rounds.length === 0) return;
    const updatedRounds = rounds.slice(0, -1);
    localStorage.setItem("callBreakRounds", JSON.stringify(updatedRounds));
    localStorage.setItem(
      "callBreakCurrentRound",
      JSON.stringify(rounds.length)
    );
    router.push("/callbreak/calls");
  };

  const resetGame = () => {
    if (
      confirm(
        "Are you sure you want to reset the game? All progress will be lost."
      )
    ) {
      localStorage.removeItem("callBreakRounds");
      localStorage.removeItem("callBreakCurrentRound");
      localStorage.removeItem("callBreakCurrentCalls");
      localStorage.removeItem("callBreakCurrentGame");
      router.push("/callbreak/settings");
    }
  };

  const playerTotals = getPlayerTotals();
  const payments = calculatePayments();
  const lastRound = rounds[rounds.length - 1];

  const roundsPerGame = settings?.roundsPerGame || 5;
  const gamesPerMatch = settings?.gamesPerMatch || 4;
  const totalRounds = roundsPerGame * gamesPerMatch;
  const isGameComplete = rounds.length >= totalRounds;
  const isRoundComplete = rounds.length % roundsPerGame === 0;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="sticky top-0 z-40 bg-gradient-to-r from-accent/90 to-accent backdrop-blur-lg border-b shadow-lg">
        <div className="container max-w-4xl mx-auto px-3 py-3 flex items-center justify-between">
          <div className="w-8">
            <BarChart3 className="h-5 w-5 text-accent-foreground" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold text-accent-foreground">
              {isGameComplete ? "🏆 Final Results" : "Score Board"}
            </h1>
            <p className="text-xs text-accent-foreground/80">
              Game {currentGame} / {gamesPerMatch} • Round {rounds.length} /{" "}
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
        {isGameComplete && playerTotals.length > 0 && (
          <div className="glass-card p-6 text-center border-2 border-accent animate-fade-in">
            <Trophy className="w-12 h-12 mx-auto mb-3 text-accent" />
            <h2 className="text-2xl font-bold mb-1">{playerTotals[0].name}</h2>
            <p className="text-muted-foreground mb-3 text-base">Champion</p>
            <div className="text-4xl font-bold text-accent mb-1">
              {playerTotals[0].total}
            </div>
            <p className="text-xs text-muted-foreground">Total Points</p>
          </div>
        )}

        {isRoundComplete && !isGameComplete && (
          <div className="glass-card p-4 text-center border-accent/50 bg-accent/5 animate-fade-in">
            <p className="text-sm font-semibold text-accent">
              🎯 Game {currentGame} Complete! Starting Game {currentGame + 1}...
            </p>
          </div>
        )}

        {!isGameComplete && lastRound && (
          <div className="glass-card overflow-hidden animate-fade-in">
            <div className="bg-accent/10 px-4 py-3 border-b">
              <h2 className="font-semibold text-base">
                Round {lastRound.roundNumber} Summary
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">
                      Player
                    </th>
                    <th className="px-4 py-3 text-center font-semibold">
                      Calls
                    </th>
                    <th className="px-4 py-3 text-center font-semibold">Won</th>
                    <th className="px-4 py-3 text-center font-semibold">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((p) => (
                    <tr key={p.id} className="border-b hover:bg-muted/50">
                      <td className="px-4 py-3 font-medium">{p.name}</td>
                      <td className="px-4 py-3 text-center">
                        {lastRound.calls[p.id]}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {lastRound.handsWon[p.id]}
                      </td>
                      <td
                        className={`px-4 py-3 text-center font-bold ${
                          lastRound.scores[p.id] >= 0
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        {lastRound.scores[p.id] >= 0 ? "+" : ""}
                        {lastRound.scores[p.id]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="glass-card overflow-hidden">
          <div className="bg-accent text-accent-foreground px-4 py-3">
            <h2 className="font-semibold text-base">Current Standings</h2>
          </div>

          <div className="divide-y">
            {playerTotals.map((player, idx) => (
              <div
                key={player.id}
                className={`flex items-center justify-between p-4 transition-colors ${
                  idx === 0 ? "bg-accent/10" : "hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center ${
                      idx === 0
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-base">{player.name}</div>
                    {idx === 0 && (
                      <div className="text-xs text-accent font-medium">
                        {isGameComplete ? "🏆 Champion" : "👑 Leading"}
                      </div>
                    )}
                  </div>
                </div>
                <div
                  className={`text-2xl font-bold ${
                    idx === 0 ? "text-accent" : ""
                  }`}
                >
                  {player.total}
                </div>
              </div>
            ))}
          </div>
        </div>

        {rounds.length > 0 && (
          <Button
            variant="outline"
            className="w-full h-10 text-sm bg-transparent"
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
            <div className="bg-accent text-accent-foreground px-4 py-3">
              <h2 className="font-semibold text-base">Round by Round</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Round</th>
                    {players.map((p) => (
                      <th
                        key={p.id}
                        className="px-4 py-3 text-center font-semibold"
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
                      <td className="px-4 py-3 font-medium">
                        #{round.roundNumber}
                      </td>
                      {players.map((p) => (
                        <td
                          key={p.id}
                          className={`px-4 py-3 text-center font-semibold ${
                            round.scores[p.id] >= 0
                              ? "text-success"
                              : "text-destructive"
                          }`}
                        >
                          {round.scores[p.id] >= 0 ? "+" : ""}
                          {round.scores[p.id]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {isGameComplete && payments && (
          <div className="glass-card overflow-hidden animate-fade-in">
            <div className="bg-accent text-accent-foreground px-4 py-3 flex items-center gap-2">
              <Coins className="h-4 w-4" />
              <h2 className="font-semibold text-base">Final Payments</h2>
            </div>

            <div className="divide-y">
              {playerTotals.map((player, idx) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center ${
                        idx === 0
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div className="font-semibold">{player.name}</div>
                  </div>
                  <div
                    className={`text-xl font-bold ${
                      payments[player.id] > 0
                        ? "text-success"
                        : payments[player.id] < 0
                        ? "text-destructive"
                        : ""
                    }`}
                  >
                    {payments[player.id] > 0 ? "+" : ""}Rs.{" "}
                    {payments[player.id]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={editPrevious}
            disabled={rounds.length === 0}
            className="gap-2 bg-transparent h-11 text-sm"
          >
            <Edit className="h-4 w-4" />
            Edit Previous
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={resetGame}
            className="gap-2 text-destructive hover:text-destructive bg-transparent h-11 text-sm"
          >
            <Trash2 className="h-4 w-4" />
            Reset Game
          </Button>
          {!isGameComplete ? (
            <Button
              size="lg"
              onClick={nextRound}
              className="bg-accent hover:bg-accent/90 h-11 text-sm"
            >
              Next Round →
            </Button>
          ) : (
            <Link href="/" className="md:col-span-1">
              <Button
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 h-11 text-sm"
              >
                Back to Home
              </Button>
            </Link>
          )}
        </div>
      </div>

      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </main>
  );
}
