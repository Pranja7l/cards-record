"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import type { Player, GameSettings, MarriageRound } from "@/lib/types";
import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MarriagePlayPage() {
  const router = useRouter();
  const [players, setPlayers] = useState<Player[]>([]);
  const [settings, setSettings] = useState<GameSettings | null>(null);
  const [rounds, setRounds] = useState<MarriageRound[]>([]);
  const [currentRound, setCurrentRound] = useState(1);
  const [betterMultiplier, setBetterMultiplier] = useState(1);
  const [winnerId, setWinnerId] = useState<string>("");
  const [dealingFoulBy, setDealingFoulBy] = useState<string>("");

  useEffect(() => {
    const savedPlayers = JSON.parse(
      localStorage.getItem("marriagePlayers") || "[]"
    );
    const savedSettings = JSON.parse(
      localStorage.getItem("marriageSettings") || "{}"
    );
    const savedRounds = JSON.parse(
      localStorage.getItem("marriageRounds") || "[]"
    );
    setPlayers(
      savedPlayers.map((p: Player) => ({
        ...p,
        maal: 0,
        seen: false,
        isWinner: false,
      }))
    );
    setSettings(savedSettings);
    setRounds(savedRounds);
    setCurrentRound(savedRounds.length + 1);
  }, []);

  const updateMaal = (id: string, value: number) => {
    setPlayers(
      players.map((p) =>
        p.id === id ? { ...p, maal: value, seen: value > 0 ? true : p.seen } : p
      )
    );
  };

  const updateSeen = (id: string, value: string) => {
    setPlayers(
      players.map((p) => (p.id === id ? { ...p, seen: value === "seen" } : p))
    );
  };

  const setWinner = (id: string) => {
    setWinnerId(id);
    setPlayers(
      players.map((p) => ({
        ...p,
        isWinner: p.id === id,
        seen: p.id === id ? true : p.seen,
      }))
    );
  };

  const calculateRound = () => {
    if (!winnerId || !settings) {
      alert("Please select a winner!");
      return;
    }

    const totalPlayers = players.length;
    const totalMaal = players.reduce((sum, p) => sum + (p.maal || 0), 0);
    const winner = players.find((p) => p.id === winnerId)!;

    let totalLossToWinner = 0;
    const roundPlayers = players.map((p) => {
      if (p.id === winnerId) {
        return {
          id: p.id,
          name: p.name,
          maal: p.maal,
          seen: true,
          points: 0,
          dealingFoul: dealingFoulBy === p.id,
        };
      }

      const seenOrUnseen = p.seen ? settings.seenPoint : settings.unseenPoint;
      let point =
        (p.maal * totalPlayers - (totalMaal + seenOrUnseen)) * betterMultiplier;

      if (dealingFoulBy === p.id) {
        point -= settings.foulPoint;
      }

      totalLossToWinner += point;

      return {
        id: p.id,
        name: p.name,
        maal: p.maal,
        seen: p.seen,
        points: point,
        dealingFoul: dealingFoulBy === p.id,
      };
    });

    const winnerPoints = -totalLossToWinner;
    const finalPlayers = roundPlayers.map((p) =>
      p.id === winnerId ? { ...p, points: winnerPoints } : p
    );

    const newRound: MarriageRound = {
      roundNumber: currentRound,
      winner: winner.name,
      players: finalPlayers,
      betterMultiplier,
      dealingFoulBy: dealingFoulBy || undefined,
    };

    const updatedRounds = [...rounds, newRound];
    setRounds(updatedRounds);
    localStorage.setItem("marriageRounds", JSON.stringify(updatedRounds));

    router.push("/marriage/scoreboard");
  };

  const totalMaal = players.reduce((sum, p) => sum + (p.maal || 0), 0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="sticky top-0 z-40 bg-gradient-to-r from-accent/90 to-accent backdrop-blur-lg border-b shadow-lg">
        <div className="container max-w-4xl mx-auto px-3 py-3 flex items-center justify-between">
          <Link href="/marriage/players">
            <Button
              variant="ghost"
              size="icon"
              className="text-accent-foreground hover:bg-accent-foreground/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="text-xl font-bold text-accent-foreground">
              Maal Point Entry
            </h1>
            <p className="text-xs text-accent-foreground/80">
              Round {currentRound}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="glass-card p-3">
            <div className="text-xs text-muted-foreground mb-1">Point Rate</div>
            <div className="text-xl font-bold text-accent">
              Rs. {settings?.pointRate}/pt
            </div>
          </div>
          <div className="glass-card p-3 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground mb-1">
                Better Multiplier
              </div>
              <div className="text-xl font-bold">{betterMultiplier}x</div>
            </div>
            <Switch
              checked={betterMultiplier === 2}
              onCheckedChange={(val) => setBetterMultiplier(val ? 2 : 1)}
              className="data-[state=checked]:bg-accent"
            />
          </div>
        </div>

        <div className="glass-card p-4 border-2 border-accent/20">
          <Label className="text-sm font-semibold mb-2 flex items-center gap-2">
            <span className="text-lg">👑</span> Select Winner
          </Label>
          <Select value={winnerId} onValueChange={setWinner}>
            <SelectTrigger className="h-11 text-base bg-background/50">
              <SelectValue placeholder="Choose the round winner" />
            </SelectTrigger>
            <SelectContent>
              {players.map((p) => (
                <SelectItem key={p.id} value={p.id} className="text-base">
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          {players.map((p) => (
            <div
              key={p.id}
              className={`glass-card p-4 transition-all duration-300 ${
                winnerId === p.id
                  ? "border-2 border-accent shadow-lg shadow-accent/20"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold">{p.name}</h3>
                {winnerId === p.id && <span className="text-lg">👑</span>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <Button
                  variant={winnerId === p.id ? "default" : "outline"}
                  className={`h-10 text-sm ${
                    winnerId === p.id ? "bg-accent hover:bg-accent/90" : ""
                  }`}
                  onClick={() => setWinner(p.id)}
                >
                  {winnerId === p.id ? "✓ Winner" : "Set Winner"}
                </Button>

                <div className="relative">
                  <Input
                    type="number"
                    min={0}
                    value={p.maal || ""}
                    onChange={(e) => updateMaal(p.id, Number(e.target.value))}
                    className="h-10 text-center text-base font-bold pr-14"
                    placeholder="0"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    maal
                  </span>
                </div>

                <Select
                  value={p.seen ? "seen" : "unseen"}
                  onValueChange={(val) => updateSeen(p.id, val)}
                  disabled={winnerId === p.id}
                >
                  <SelectTrigger className="h-10 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="seen">👁️ Seen</SelectItem>
                    <SelectItem value="unseen">🙈 Unseen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card p-4 bg-muted/30">
          <div className="flex items-start gap-2 mb-2">
            <span className="text-base">⚠️</span>
            <div className="flex-1">
              <h4 className="font-semibold text-sm mb-1">
                Dealing Foul (Optional)
              </h4>
              <p className="text-xs text-muted-foreground">
                Select if a dealer made a mistake and must pay foul points
              </p>
            </div>
          </div>
          <Select value={dealingFoulBy} onValueChange={setDealingFoulBy}>
            <SelectTrigger className="h-10 text-sm bg-background/50">
              <SelectValue placeholder="No dealing foul" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No dealing foul</SelectItem>
              {players.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={calculateRound}
          className="w-full h-12 text-base bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-lg"
          disabled={!winnerId}
        >
          Calculate Round & Continue →
        </Button>
      </div>
    </main>
  );
}
