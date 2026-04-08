/**
 * AI logic with three difficulty levels
 */
import { Board, DifficultyLevel, Player } from './types.js';
export declare class AI {
    private difficulty;
    constructor(difficulty?: DifficultyLevel);
    /**
     * Get the best move for the AI based on difficulty level
     */
    getBestMove(board: Board, player: Player): number;
    /**
     * Easy: Random move
     */
    private getRandomMove;
    /**
     * Medium: Blocks winning moves or takes winning move
     */
    private getMediumMove;
    /**
     * Hard: Minimax algorithm for perfect play
     */
    private getMinimaxMove;
    /**
     * Minimax algorithm with alpha-beta pruning
     */
    private minimax;
    /**
     * Change AI difficulty
     */
    setDifficulty(difficulty: DifficultyLevel): void;
}
//# sourceMappingURL=ai.d.ts.map