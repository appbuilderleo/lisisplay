export type GameId = 'kiyumi' | 'impostor' | 'zoe' | 'cubo';

export type AppView = 'splash' | 'hub' | GameId;

export type RulesTab = 'geral' | GameId;

export type CubeSize = 2 | 3;

export interface CubeSolveRecord {
  id: string;
  size: CubeSize;
  timeMs: number;
  moves: number;
  seed: string;
  createdAt: number;
}

export interface CubeRoomPlayer {
  id: string;
  name: string;
  isHost: boolean;
  status: 'ready' | 'solving' | 'solved';
  timeMs?: number;
  moves?: number;
}

export interface WordDeck {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  words: string[];
}

export interface ZoeDeck {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  questions: string[];
}

export type KiyumiMode = 'mimica' | 'descreve';

export interface KiyumiRoundWord {
  word: string;
  status: 'correct' | 'passed';
}

export interface KiyumiRoundRecord {
  roundNumber: number;
  deckName: string;
  mode: KiyumiMode;
  score: number;
  roundPoints: number;
  passed: number;
  items: KiyumiRoundWord[];
  deckExhausted?: boolean;
}

export interface ImpostorPlayer {
  id: string;
  name: string;
}

export interface ImpostorConfig {
  players: ImpostorPlayer[];
  deckId: string;
  impostorCount: 1 | 2;
  showCategoryToImpostor: boolean;
  debateSeconds: number; // 180 (3m), 300 (5m), 0 (Ilimitado)
}

export interface ImpostorMatch {
  secretWord: string;
  categoryName: string;
  deckId: string;
  impostorIds: string[];
  firstSpeakerId: string;
  lastChanceOptions: string[];
}

export interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  onConfirm: () => void;
}
