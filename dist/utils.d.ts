/**
 * Utility functions for the Tic-Tac-Toe game
 */
import { Board, Player } from './types.js';
/**
 * Check if there is a winner on the board
 */
export declare function checkWinner(board: Board): {
    winner: Player;
    winningCells: number[];
};
/**
 * Check if the board is full (draw condition)
 */
export declare function isBoardFull(board: Board): boolean;
/**
 * Get all available empty cells
 */
export declare function getAvailableMoves(board: Board): number[];
/**
 * Check if a position is valid and empty
 */
export declare function isValidMove(board: Board, index: number): boolean;
/**
 * Create a copy of the board
 */
export declare function copyBoard(board: Board): Board;
/**
 * Count pieces on the board for a specific player
 */
export declare function countPieces(board: Board, player: Player): number;
/**
 * Get the opponent player
 */
export declare function getOpponent(player: Player): Player;
/**
 * Evaluate board state for a player (used in AI scoring)
 */
export declare function evaluateBoard(board: Board, player: Player): number;
/**
 * Count winning threats (lines with 2 pieces and 1 empty) for scoring
 */
export declare function countThreats(board: Board, player: Player): number;
//# sourceMappingURL=utils.d.ts.map