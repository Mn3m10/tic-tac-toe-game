/**
 * Utility functions for the Tic-Tac-Toe game
 */

import { Board, Player, WINNING_COMBINATIONS, BOARD_SIZE } from './types.js';

/**
 * Check if there is a winner on the board
 */
export function checkWinner(board: Board): { winner: Player; winningCells: number[] } {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        winningCells: combination,
      };
    }
  }
  return { winner: null, winningCells: [] };
}

/**
 * Check if the board is full (draw condition)
 */
export function isBoardFull(board: Board): boolean {
  return board.every((cell) => cell !== null);
}

/**
 * Get all available empty cells
 */
export function getAvailableMoves(board: Board): number[] {
  return board
    .map((cell, index) => (cell === null ? index : -1))
    .filter((index) => index !== -1);
}

/**
 * Check if a position is valid and empty
 */
export function isValidMove(board: Board, index: number): boolean {
  return index >= 0 && index < BOARD_SIZE && board[index] === null;
}

/**
 * Create a copy of the board
 */
export function copyBoard(board: Board): Board {
  return [...board];
}

/**
 * Count pieces on the board for a specific player
 */
export function countPieces(board: Board, player: Player): number {
  return board.filter((cell) => cell === player).length;
}

/**
 * Get the opponent player
 */
export function getOpponent(player: Player): Player {
  return player === 'X' ? 'O' : 'X';
}

/**
 * Evaluate board state for a player (used in AI scoring)
 */
export function evaluateBoard(board: Board, player: Player): number {
  const { winner } = checkWinner(board);

  if (winner === player) return 10;
  if (winner && winner !== player) return -10;
  if (isBoardFull(board)) return 0;

  return 0;
}

/**
 * Count winning threats (lines with 2 pieces and 1 empty) for scoring
 */
export function countThreats(board: Board, player: Player): number {
  let threats = 0;

  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    const cells = [board[a], board[b], board[c]];
    const playerCount = cells.filter((cell) => cell === player).length;
    const emptyCount = cells.filter((cell) => cell === null).length;

    if (playerCount === 2 && emptyCount === 1) {
      threats++;
    }
  }

  return threats;
}
