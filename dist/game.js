/**
 * Main Tic-Tac-Toe Game Controller
 * Handles all game logic, UI rendering, and AI integration
 */
import { BOARD_SIZE } from './types.js';
import { checkWinner, isBoardFull, isValidMove, getOpponent, getAvailableMoves } from './utils.js';
import { AI } from './ai.js';
export class TicTacToe {
    constructor() {
        this.isProcessing = false;
        this.persistentScores = {
            playerX: 0,
            playerO: 0,
            draws: 0,
        };
        this.gameState = this.createNewGame();
        this.ai = new AI('medium');
        this.setupGame();
    }
    /**
     * Create a fresh game state
     */
    createNewGame() {
        return {
            board: Array(BOARD_SIZE).fill(null),
            currentPlayer: 'X',
            mode: 'PvP',
            difficulty: 'medium',
            winner: null,
            isGameOver: false,
            isDraw: false,
            moveCount: 0,
            scores: Object.assign({}, this.persistentScores),
            winningCells: [],
        };
    }
    /**
     * Set up the initial game UI and event listeners
     */
    setupGame() {
        this.attachEventListeners();
        this.render();
    }
    /**
     * Attach all event listeners
     */
    attachEventListeners() {
        var _a, _b;
        // Board cells
        document.querySelectorAll('[data-cell]').forEach((cell) => {
            cell.addEventListener('click', () => {
                const index = parseInt(cell.getAttribute('data-cell') || '0', 10);
                this.playerMove(index);
            });
        });
        // Mode buttons
        const modeButtons = document.querySelectorAll('[data-mode]');
        modeButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-mode');
                this.setGameMode(mode);
            });
        });
        // Difficulty buttons
        const diffButtons = document.querySelectorAll('[data-difficulty]');
        diffButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const difficulty = btn.getAttribute('data-difficulty');
                this.setDifficulty(difficulty);
            });
        });
        // Action buttons
        (_a = document.getElementById('restart-btn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => this.restartGame());
        (_b = document.getElementById('reset-scores-btn')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => this.resetScores());
    }
    /**
     * Handle player move (main game loop)
     */
    playerMove(index) {
        if (this.isProcessing || this.gameState.isGameOver)
            return;
        if (!isValidMove(this.gameState.board, index))
            return;
        console.log(`[PLAYER] Move at index ${index}`);
        // Make the move
        this.gameState.board[index] = this.gameState.currentPlayer;
        this.gameState.moveCount++;
        // Check for win/draw
        const { winner, winningCells } = checkWinner(this.gameState.board);
        if (winner) {
            console.log(`[GAME] Winner: ${winner}`);
            this.gameState.winner = winner;
            this.gameState.isGameOver = true;
            this.gameState.winningCells = winningCells;
            this.updateScore(winner);
            this.render();
            this.scheduleNextRound();
            return;
        }
        if (isBoardFull(this.gameState.board)) {
            console.log('[GAME] Draw detected');
            this.gameState.isDraw = true;
            this.gameState.isGameOver = true;
            this.persistentScores.draws++;
            this.gameState.scores.draws = this.persistentScores.draws;
            this.render();
            this.scheduleNextRound();
            return;
        }
        // Switch player
        this.gameState.currentPlayer = getOpponent(this.gameState.currentPlayer);
        this.render();
        console.log(`[FLOW] Player moved, currentPlayer now: ${this.gameState.currentPlayer}, mode: ${this.gameState.mode}`);
        // If AI's turn, make AI move
        if (this.gameState.mode === 'PvC' && this.gameState.currentPlayer === 'O') {
            console.log('[FLOW] Triggering AI move');
            this.triggerAIMove();
        }
        else {
            console.log('[FLOW] Not triggering AI');
        }
    }
    /**
     * Trigger AI move with delay for better UX
     */
    triggerAIMove() {
        this.isProcessing = true;
        setTimeout(() => this.makeAIMove(), 400);
    }
    /**
     * Execute AI move
     */
    makeAIMove() {
        if (this.gameState.isGameOver) {
            console.log('[AI] Game already over, canceling AI move');
            this.isProcessing = false;
            return;
        }
        const availableMoves = getAvailableMoves(this.gameState.board);
        if (availableMoves.length === 0) {
            console.log('[AI] No available moves');
            this.isProcessing = false;
            return;
        }
        const aiMove = this.ai.getBestMove(this.gameState.board, 'O');
        console.log(`[AI] AI playing at index ${aiMove} (difficulty: ${this.gameState.difficulty})`);
        if (!isValidMove(this.gameState.board, aiMove)) {
            console.warn('[AI] Invalid AI move detected, canceling');
            this.isProcessing = false;
            return;
        }
        // Make AI move
        this.gameState.board[aiMove] = 'O';
        this.gameState.moveCount++;
        console.log(`[FLOW] AI move made at ${aiMove}, board:`, this.gameState.board);
        // Check for win/draw
        const { winner, winningCells } = checkWinner(this.gameState.board);
        if (winner) {
            console.log(`[GAME] Winner: ${winner}`);
            this.gameState.winner = winner;
            this.gameState.isGameOver = true;
            this.gameState.winningCells = winningCells;
            this.updateScore(winner);
            this.render();
            this.scheduleNextRound();
            this.isProcessing = false;
            return;
        }
        if (isBoardFull(this.gameState.board)) {
            console.log('[GAME] Draw detected');
            this.gameState.isDraw = true;
            this.gameState.isGameOver = true;
            this.persistentScores.draws++;
            this.gameState.scores.draws = this.persistentScores.draws;
            this.render();
            this.scheduleNextRound();
            this.isProcessing = false;
            return;
        }
        // Switch to player
        this.gameState.currentPlayer = 'X';
        this.render();
        this.isProcessing = false;
        console.log(`[FLOW] AI moved, currentPlayer now: ${this.gameState.currentPlayer}`);
    }
    /**
     * Schedule next round after delay
     */
    scheduleNextRound() {
        // Add fade out effect before resetting
        const board = document.querySelector('.board');
        if (board) {
            board.classList.add('fade-out');
        }
        setTimeout(() => {
            this.startNextRound();
        }, 1500);
    }
    /**
     * Start new round preserving scores and settings
     */
    startNextRound() {
        console.log('[GAME] Starting next round...');
        const oldMode = this.gameState.mode;
        const oldDifficulty = this.gameState.difficulty;
        this.gameState = this.createNewGame();
        this.gameState.mode = oldMode;
        this.gameState.difficulty = oldDifficulty;
        this.gameState.scores = Object.assign({}, this.persistentScores);
        this.isProcessing = false;
        this.render();
        // Remove fade effect and add fade in
        const board = document.querySelector('.board');
        if (board) {
            board.classList.remove('fade-out');
            board.classList.add('fade-in');
            setTimeout(() => board.classList.remove('fade-in'), 300);
        }
        console.log(`[FLOW] New round started, currentPlayer: ${this.gameState.currentPlayer}, mode: ${this.gameState.mode}`);
        // If AI's turn in PvC mode, trigger AI
        if (oldMode === 'PvC' && this.gameState.currentPlayer === 'O') {
            console.log('[FLOW] AI starting new round');
            this.triggerAIMove();
        }
    }
    /**
     * Update score for winner
     */
    updateScore(winner) {
        if (winner === 'X') {
            this.persistentScores.playerX++;
            this.gameState.scores.playerX = this.persistentScores.playerX;
        }
        else if (winner === 'O') {
            this.persistentScores.playerO++;
            this.gameState.scores.playerO = this.persistentScores.playerO;
        }
    }
    /**
     * Restart current game (button click)
     */
    restartGame() {
        console.log('[GAME] Restarting game...');
        const oldMode = this.gameState.mode;
        const oldDifficulty = this.gameState.difficulty;
        this.gameState = this.createNewGame();
        this.gameState.mode = oldMode;
        this.gameState.difficulty = oldDifficulty;
        this.gameState.scores = Object.assign({}, this.persistentScores);
        this.isProcessing = false;
        this.render();
        if (oldMode === 'PvC' && this.gameState.currentPlayer === 'O') {
            console.log('[GAME] AI starts after restart');
            this.triggerAIMove();
        }
    }
    /**
     * Reset all scores
     */
    resetScores() {
        this.persistentScores = { playerX: 0, playerO: 0, draws: 0 };
        this.gameState.scores = Object.assign({}, this.persistentScores);
        this.restartGame();
    }
    /**
     * Set game mode
     */
    setGameMode(mode) {
        this.gameState.mode = mode;
        this.restartGame();
        this.updateModeButton();
    }
    /**
     * Set AI difficulty
     */
    setDifficulty(difficulty) {
        this.gameState.difficulty = difficulty;
        this.ai.setDifficulty(difficulty);
        this.updateDifficultyButton();
    }
    /**
     * Render the entire game UI
     */
    render() {
        this.renderBoard();
        this.renderStatus();
        this.renderScore();
        this.updateModeButton();
        this.updateDifficultyButton();
    }
    /**
     * Render game board
     */
    renderBoard() {
        const cells = document.querySelectorAll('[data-cell]');
        cells.forEach((cell, index) => {
            const value = this.gameState.board[index];
            const cellEl = cell;
            cellEl.textContent = value || '';
            cellEl.className = 'cell';
            if (value === 'X')
                cellEl.classList.add('x');
            if (value === 'O')
                cellEl.classList.add('o');
            if (this.gameState.winningCells.includes(index)) {
                cellEl.classList.add('winning');
            }
            cellEl.style.pointerEvents = this.gameState.isGameOver || this.isProcessing ? 'none' : 'auto';
        });
    }
    /**
     * Render status message
     */
    renderStatus() {
        const status = document.getElementById('status');
        if (!status)
            return;
        if (this.gameState.isGameOver) {
            if (this.gameState.isDraw) {
                status.textContent = "🤝 It's a Draw!";
                status.className = 'status draw-message';
            }
            else {
                const winner = this.gameState.mode === 'PvC' && this.gameState.winner === 'O' ? 'AI' : this.gameState.winner;
                status.textContent = `🎉 ${winner} Wins!`;
                status.className = `status win-message winner-${this.gameState.winner}`;
            }
        }
        else {
            const turn = this.gameState.mode === 'PvC' && this.gameState.currentPlayer === 'O' ? 'AI' : this.gameState.currentPlayer;
            status.textContent = `Turn: ${turn}`;
            status.className = `status turn-message turn-${this.gameState.currentPlayer}`;
        }
    }
    /**
     * Render score
     */
    renderScore() {
        const score = document.getElementById('score');
        if (!score)
            return;
        if (this.gameState.mode === 'PvP') {
            score.textContent = `X: ${this.gameState.scores.playerX} | O: ${this.gameState.scores.playerO} | Draws: ${this.gameState.scores.draws}`;
        }
        else {
            score.textContent = `You: ${this.gameState.scores.playerX} | AI: ${this.gameState.scores.playerO} | Draws: ${this.gameState.scores.draws}`;
        }
    }
    /**
     * Update mode button active state
     */
    updateModeButton() {
        document.querySelectorAll('[data-mode]').forEach((btn) => {
            const mode = btn.getAttribute('data-mode');
            if (mode === this.gameState.mode) {
                btn.classList.add('active');
            }
            else {
                btn.classList.remove('active');
            }
        });
        const diffSection = document.getElementById('difficulty-controls');
        if (diffSection) {
            diffSection.style.display = this.gameState.mode === 'PvC' ? 'flex' : 'none';
        }
    }
    /**
     * Update difficulty button active state
     */
    updateDifficultyButton() {
        document.querySelectorAll('[data-difficulty]').forEach((btn) => {
            const diff = btn.getAttribute('data-difficulty');
            if (diff === this.gameState.difficulty) {
                btn.classList.add('active');
            }
            else {
                btn.classList.remove('active');
            }
        });
    }
}
/**
 * Initialize game when page loads
 */
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
//# sourceMappingURL=game.js.map