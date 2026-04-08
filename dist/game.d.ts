/**
 * Main Tic-Tac-Toe Game Controller
 * Handles all game logic, UI rendering, and AI integration
 */
export declare class TicTacToe {
    private gameState;
    private ai;
    private isProcessing;
    private persistentScores;
    constructor();
    /**
     * Create a fresh game state
     */
    private createNewGame;
    /**
     * Set up the initial game UI and event listeners
     */
    private setupGame;
    /**
     * Attach all event listeners
     */
    private attachEventListeners;
    /**
     * Handle player move (main game loop)
     */
    private playerMove;
    /**
     * Trigger AI move with delay for better UX
     */
    private triggerAIMove;
    /**
     * Execute AI move
     */
    private makeAIMove;
    /**
     * Schedule next round after delay
     */
    private scheduleNextRound;
    /**
     * Start new round preserving scores and settings
     */
    private startNextRound;
    /**
     * Update score for winner
     */
    private updateScore;
    /**
     * Restart current game (button click)
     */
    private restartGame;
    /**
     * Reset all scores
     */
    private resetScores;
    /**
     * Set game mode
     */
    private setGameMode;
    /**
     * Set AI difficulty
     */
    private setDifficulty;
    /**
     * Render the entire game UI
     */
    private render;
    /**
     * Render game board
     */
    private renderBoard;
    /**
     * Render status message
     */
    private renderStatus;
    /**
     * Render score
     */
    private renderScore;
    /**
     * Update mode button active state
     */
    private updateModeButton;
    /**
     * Update difficulty button active state
     */
    private updateDifficultyButton;
}
//# sourceMappingURL=game.d.ts.map