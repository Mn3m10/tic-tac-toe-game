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
export declare const WINNING_COMBINATIONS: number[][];
export declare const BOARD_SIZE = 9;
//# sourceMappingURL=types.d.ts.map