/**
 * AI logic with three difficulty levels
 */

import {
  Board,
  DifficultyLevel,
  Player,
  WINNING_COMBINATIONS,
} from './types.js';
import {
  getAvailableMoves,
  checkWinner,
  isBoardFull,
  getOpponent,
  evaluateBoard,
  countThreats,
  copyBoard,
} from './utils.js';

export class AI {
  private difficulty: DifficultyLevel;

  constructor(difficulty: DifficultyLevel = 'medium') {
    this.difficulty = difficulty;
  }

  /**
   * Get the best move for the AI based on difficulty level
   */
  public getBestMove(board: Board, player: Player): number {
    switch (this.difficulty) {
      case 'easy':
        return this.getRandomMove(board);
      case 'medium':
        return this.getMediumMove(board, player);
      case 'hard':
        return this.getMinimaxMove(board, player);
      default:
        return this.getRandomMove(board);
    }
  }

  /**
   * Easy: Random move
   */
  private getRandomMove(board: Board): number {
    const availableMoves = getAvailableMoves(board);
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  /**
   * Medium: Blocks winning moves or takes winning move
   */
  private getMediumMove(board: Board, player: Player): number {
    const availableMoves = getAvailableMoves(board);
    const opponent = getOpponent(player);

    // Try to win
    for (const move of availableMoves) {
      const testBoard = copyBoard(board);
      testBoard[move] = player;
      const { winner } = checkWinner(testBoard);
      if (winner === player) {
        return move;
      }
    }

    // Block opponent from winning
    for (const move of availableMoves) {
      const testBoard = copyBoard(board);
      testBoard[move] = opponent;
      const { winner } = checkWinner(testBoard);
      if (winner === opponent) {
        return move;
      }
    }

    // Count threats and attack aggressively
    let bestMove = availableMoves[0];
    let bestScore = -Infinity;

    for (const move of availableMoves) {
      const testBoard = copyBoard(board);
      testBoard[move] = player;
      const score = countThreats(testBoard, player) * 2 - countThreats(testBoard, opponent);
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }

    return bestMove;
  }

  /**
   * Hard: Minimax algorithm for perfect play
   */
  private getMinimaxMove(board: Board, player: Player): number {
    const availableMoves = getAvailableMoves(board);
    let bestScore = -Infinity;
    let bestMove = availableMoves[0];

    for (const move of availableMoves) {
      const testBoard = copyBoard(board);
      testBoard[move] = player;
      const score = this.minimax(testBoard, 0, false, player);

      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }

    return bestMove;
  }

  /**
   * Minimax algorithm with alpha-beta pruning
   */
  private minimax(
    board: Board,
    depth: number,
    isMaximizing: boolean,
    aiPlayer: Player,
  ): number {
    const { winner } = checkWinner(board);
    const opponent = getOpponent(aiPlayer);

    // Terminal states
    if (winner === aiPlayer) return 10 - depth;
    if (winner === opponent) return depth - 10;
    if (isBoardFull(board)) return 0;

    const availableMoves = getAvailableMoves(board);

    if (isMaximizing) {
      // AI's turn (maximizing)
      let bestScore = -Infinity;
      for (const move of availableMoves) {
        const testBoard = copyBoard(board);
        testBoard[move] = aiPlayer;
        const score = this.minimax(testBoard, depth + 1, false, aiPlayer);
        bestScore = Math.max(score, bestScore);
      }
      return bestScore;
    } else {
      // Opponent's turn (minimizing)
      let bestScore = Infinity;
      for (const move of availableMoves) {
        const testBoard = copyBoard(board);
        testBoard[move] = opponent;
        const score = this.minimax(testBoard, depth + 1, true, aiPlayer);
        bestScore = Math.min(score, bestScore);
      }
      return bestScore;
    }
  }

  /**
   * Change AI difficulty
   */
  public setDifficulty(difficulty: DifficultyLevel): void {
    this.difficulty = difficulty;
  }
}
