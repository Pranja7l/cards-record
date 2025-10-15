export interface GameSettings {
  pointRate: number;
  murder: boolean;
  kidnap: boolean;
  seenPoint: number;
  unseenPoint: number;
  dubleeBonus: number;
  foulPoint: number;
}

export interface Player {
  id: string;
  name: string;
  maal: number;
  seen: boolean;
  isWinner: boolean;
  calculatedPoint?: number;
}

export interface CallBreakSettings {
  rate: number;
  rounds: number;
  doubleNegative: boolean;
  enablePayments: boolean;
  payment1st: number; // Amount 1st place receives from each lower position
  payment2nd: number; // Amount 2nd place pays to 1st
  payment3rd: number; // Amount 3rd place pays to 1st
  payment4th: number; // Amount 4th place pays to 1st
  gamesPerMatch: number; // Total number of games in a match (e.g., 4)
  roundsPerGame: number; // Rounds per game (e.g., 5)
}

export interface CallBreakPlayer {
  id: string;
  name: string;
  calls: number[];
  points: number[];
  total: number;
}

export interface MarriageRound {
  roundNumber: number;
  winner: string;
  players: {
    id: string;
    name: string;
    maal: number;
    seen: boolean;
    points: number;
    dealingFoul?: boolean;
  }[];
  betterMultiplier: number;
  dealingFoulBy?: string;
}

export interface MarriageGameState {
  settings: GameSettings;
  players: Player[];
  rounds: MarriageRound[];
  currentRound: number;
}

export interface CallBreakRound {
  roundNumber: number;
  calls: { [playerId: string]: number };
  handsWon: { [playerId: string]: number };
  scores: { [playerId: string]: number };
}

export interface CallBreakGameState {
  settings: CallBreakSettings;
  players: CallBreakPlayer[];
  rounds: CallBreakRound[];
  currentRound: number;
  currentGame: number; // Which game we're in (1-4)
  phase: "calls" | "points"; // Track whether we're entering calls or points
}
