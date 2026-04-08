/**
 * Core types and interfaces for the Tic-Tac-Toe game
 */

export type Player = 'X' | 'O' | null;
export type CellValue = Player;
export type Board = CellValue[];
export type GameMode = 'PvP' | 'PvC';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface GameState {
  board: Board;
  currentPlayer: Player;
  mode: GameMode;
  difficulty: DifficultyLevel;
  winner: Player;
  isGameOver: boolean;
  isDraw: boolean;
  moveCount: number;
  scores: {
    playerX: number;
    playerO: number;
    draws: number;
  };
  winningCells: number[];
}

export const WINNING_COMBINATIONS: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const BOARD_SIZE = 9;
