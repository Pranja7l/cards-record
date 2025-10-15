import type { Player, GameSettings } from "./types";

export function calculateMarriagePoints(
  players: Player[],
  settings: GameSettings
) {
  const totalPlayers = players.length;
  const totalMaal = players.reduce((sum, p) => sum + (p.maal || 0), 0);
  const winner = players.find((p) => p.isWinner);

  if (!winner) return players;

  let totalLossToWinner = 0;
  const updatedPlayers = players.map((p) => {
    if (p.isWinner) return { ...p, calculatedPoint: 0 };

    const seenOrUnseen = p.seen ? settings.seenPoint : settings.unseenPoint;
    const point = p.maal! * totalPlayers - (totalMaal + seenOrUnseen);

    totalLossToWinner += point;

    return { ...p, calculatedPoint: point };
  });

  const winnerPoints = -totalLossToWinner;
  return updatedPlayers.map((p) =>
    p.isWinner ? { ...p, calculatedPoint: winnerPoints } : p
  );
}

export function calculateCallBreakScore(
  call: number,
  points: number,
  rate: number
): number {
  if (points >= call) {
    return call * rate + (points - call);
  } else {
    return -call * rate;
  }
}
