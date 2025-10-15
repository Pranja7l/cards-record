import { Player } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PlayerRow({
  player,
  setWinner,
  updatePlayer,
}: {
  player: Player;
  setWinner: (id: string) => void;
  updatePlayer: (id: string, key: keyof Player, value: any) => void;
}) {
  return (
    <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex flex-col w-full md:w-1/3">
        <Label>{player.name}</Label>
        <Button
          size="sm"
          variant={player.isWinner ? "default" : "outline"}
          onClick={() => setWinner(player.id)}
        >
          {player.isWinner ? "Winner ✅" : "Set Winner"}
        </Button>
      </div>

      <div className="flex items-center gap-2 w-full md:w-1/3">
        <Label>Maal</Label>
        <Input
          type="number"
          value={player.maal || ""}
          onChange={(e) =>
            updatePlayer(player.id, "maal", Number(e.target.value))
          }
        />
      </div>

      <div className="flex items-center gap-2 w-full md:w-1/3">
        <Label>Seen</Label>
        <input
          type="checkbox"
          checked={player.seen || false}
          onChange={(e) => updatePlayer(player.id, "seen", e.target.checked)}
        />
      </div>
    </Card>
  );
}
