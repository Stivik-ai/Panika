export interface Answer {
  id: string;
  text: string;
  value: number;
}

export interface Question {
  id: string;
  text: string;
  answers: Answer[];
}

export interface User {
  id: string;
  nickname: string;
  hasPremium: boolean;
  premiumType: "monthly" | "lifetime" | null;
}

export interface PlayerInRoom {
  userId: string;
  nickname: string;
  score: number;
  ready: boolean;
  selectedAnswer?: string;
}

export interface Room {
  code: string;
  hostId: string;
  players: PlayerInRoom[];
  maxRounds: number;
  currentRound: number;
  state: "lobby" | "inGame" | "finished";
  isPremium: boolean;
}

export type RankTitle = 
  | "Inteligent Mądrala" 
  | "Kumaty w stresie" 
  | "Średniak Paniki" 
  | "Mądry inaczej";

export function getRankFromScore(score: number, maxPossible: number): RankTitle {
  const percentage = (score / maxPossible) * 100;
  if (percentage >= 75) return "Inteligent Mądrala";
  if (percentage >= 50) return "Kumaty w stresie";
  if (percentage >= 25) return "Średniak Paniki";
  return "Mądry inaczej";
}