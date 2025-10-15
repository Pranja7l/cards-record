import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SpadeIcon } from "@/app/components/spade-icon";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { ArrowRight, Trophy, Users } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-6 md:p-8">
        <div className="flex items-center gap-3">
          <SpadeIcon className="w-8 h-8 md:w-10 md:h-10 text-accent" />
          <span className="text-xl md:text-2xl font-semibold tracking-tight">
            Card Score
          </span>
        </div>
        <ThemeToggle />
      </header>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight">
            Elevate Your
            <span className="block text-accent mt-2">Card Game</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Professional scoring for Marriage and Call Break. Track every round,
            celebrate every victory.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Trophy className="w-4 h-4" />
              <span>Track Scores</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-muted-foreground" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>Multiple Players</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-muted-foreground" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <SpadeIcon className="w-4 h-4" />
              <span>Beautiful Interface</span>
            </div>
          </div>
        </div>

        {/* Game Cards */}
        <div className="grid gap-6 w-full max-w-4xl mx-auto mt-16 md:grid-cols-2 px-6">
          <Card className="group relative overflow-hidden border-2 hover:border-accent transition-all duration-500 animate-scale-in bg-card/50 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-8 md:p-10 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <SpadeIcon className="w-8 h-8 text-accent" />
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl font-serif font-bold">Marriage</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Track maal points, winners, and calculate scores with
                  precision across multiple rounds.
                </p>
              </div>

              <Link href="/marriage/settings" className="block">
                <Button size="lg" className="w-full group/btn">
                  <span>Start Game</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card
            className="group relative overflow-hidden border-2 hover:border-accent transition-all duration-500 animate-scale-in bg-card/50 backdrop-blur-sm"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative p-8 md:p-10 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <SpadeIcon className="w-8 h-8 text-accent" />
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl font-serif font-bold">Call Break</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Record calls, track hands won, and maintain detailed
                  scorecards for every round.
                </p>
              </div>

              <Link href="/callbreak/settings" className="block">
                <Button size="lg" className="w-full group/btn">
                  <span>Start Game</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-sm text-muted-foreground">
        <p>Crafted for card game enthusiasts</p>
      </footer>
      {/* </CHANGE> */}
    </main>
  );
}
