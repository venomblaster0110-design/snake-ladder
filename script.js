class SnakeLadderGame {
    constructor() {
        this.boardSize = 100;
        this.players = [
            { id: 1, name: 'Player 1', position: 0, color: 'player-1' },
            { id: 2, name: 'Player 2', position: 0, color: 'player-2' },
            { id: 3, name: 'Player 3', position: 0, color: 'player-3' },
            { id: 4, name: 'Player 4', position: 0, color: 'player-4' }
        ];
        this.currentPlayer = 0;
        this.gameActive = true;
        this.diceValue = 0;

        // Snakes: start -> end
        this.snakes = {
            16: 6, 47: 26, 49: 11, 56: 53, 62: 18, 87: 24, 93: 73, 95: 75, 98: 79
        };

        // Ladders: start -> end
        this.ladders = {
            2: 38, 7: 14, 15: 26, 21: 42, 28: 84, 51: 67, 72: 91, 78: 98
        };

        this.init();
    }

    init() {
        this.renderBoard();
        this.updatePlayerDisplay();
        this.setupEventListeners();
        this.showMessage('Game Started! Player 1\'s Turn');
    }

    setupEventListeners() {
        document.getElementById('rollBtn').addEventListener('click', () => this.rollDice());
        document.getElementById('newGameBtn').addEventListener('click', () => this.newGame());
    }

    renderBoard() {
        const boardContainer = document.getElementById('gameBoard');
        boardContainer.innerHTML = '';

        // Create cells in reverse order for snake and ladder board layout
        const cells = [];
        for (let i = 1; i <= this.boardSize; i++) {
            cells.push(i);
        }

        // Reverse every other row for proper board layout
        const boardLayout = [];
        for (let row = 0; row < 10; row++) {
            if (row % 2 === 0) {
                for (let col = 0; col < 10; col++) {
                    boardLayout.push(this.boardSize - (row * 10) - col);
                }
            } else {
                for (let col = 9; col >= 0; col--) {
                    boardLayout.push(this.boardSize - (row * 10) - col);
                }
            }
        }

        boardLayout.forEach(cellNum => {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${cellNum}`;
            cell.textContent = cellNum;

            if (this.snakes[cellNum]) {
                cell.classList.add('has-snake');
            }
            if (this.ladders[cellNum]) {
                cell.classList.add('has-ladder');
            }

            boardContainer.appendChild(cell);
        });

        this.updatePlayerPositions();
    }

    updatePlayerPositions() {
        // Clear all player pieces
        document.querySelectorAll('.player-piece').forEach(piece => piece.remove());

        // Add player pieces
        this.players.forEach(player => {
            if (player.position > 0 && player.position <= this.boardSize) {
                const cell = document.getElementById(`cell-${player.position}`);
                if (cell) {
                    const piece = document.createElement('div');
                    piece.className = `player-piece ${player.color}`;
                    piece.textContent = player.id;
                    cell.appendChild(piece);
                }
            }
        });
    }

    updatePlayerDisplay() {
        const display = document.getElementById('playersDisplay');
        display.innerHTML = '';

        this.players.forEach(player => {
            const status = document.createElement('div');
            status.className = `player-status ${player.color}`;
            if (this.currentPlayer === player.id - 1) {
                status.classList.add('active');
            }
            status.innerHTML = `<span>${player.name}</span><span>Position: ${player.position}</span>`;
            display.appendChild(status);
        });
    }

    rollDice() {
        if (!this.gameActive) return;

        const rollBtn = document.getElementById('rollBtn');
        rollBtn.disabled = true;

        // Animate dice roll
        const diceDisplay = document.getElementById('diceDisplay');
        let rollCount = 0;
        const rollInterval = setInterval(() => {
            this.diceValue = Math.floor(Math.random() * 6) + 1;
            diceDisplay.textContent = this.diceValue;
            rollCount++;
            if (rollCount > 10) {
                clearInterval(rollInterval);
                this.movePlayer();
                rollBtn.disabled = false;
            }
        }, 100);
    }

    movePlayer() {
        const player = this.players[this.currentPlayer];
        let newPosition = player.position + this.diceValue;

        // Check if player went beyond 100
        if (newPosition > this.boardSize) {
            this.showMessage(`${player.name} overshot! Need exact landing on 100.`);
            this.nextPlayer();
            return;
        }

        player.position = newPosition;
        this.showMessage(`${player.name} rolled ${this.diceValue} and moved to ${newPosition}`);

        // Check for snake or ladder
        setTimeout(() => {
            if (this.snakes[newPosition]) {
                const snakeEnd = this.snakes[newPosition];
                player.position = snakeEnd;
                this.showMessage(`🐍 Snake! ${player.name} slid down to ${snakeEnd}`);
            } else if (this.ladders[newPosition]) {
                const ladderEnd = this.ladders[newPosition];
                player.position = ladderEnd;
                this.showMessage(`🪜 Ladder! ${player.name} climbed up to ${ladderEnd}`);
            }

            this.updatePlayerPositions();
            this.updatePlayerDisplay();

            // Check for winner
            if (player.position === this.boardSize) {
                this.gameActive = false;
                this.showMessage(`🎉 ${player.name} Won! 🎉`);
                document.querySelector('.message-box').classList.add('winner');
                document.getElementById('rollBtn').disabled = true;
            } else {
                // Check if rolled a 6
                if (this.diceValue === 6) {
                    this.showMessage(`${player.name} rolled a 6! Another turn.`);
                } else {
                    this.nextPlayer();
                }
            }
        }, 500);
    }

    nextPlayer() {
        this.currentPlayer = (this.currentPlayer + 1) % this.players.length;
        this.updatePlayerDisplay();
        this.showMessage(`${this.players[this.currentPlayer].name}'s Turn`);
    }

    showMessage(message) {
        const messageBox = document.getElementById('messageBox');
        messageBox.textContent = message;
    }

    newGame() {
        this.players.forEach(player => player.position = 0);
        this.currentPlayer = 0;
        this.gameActive = true;
        this.diceValue = 0;
        document.getElementById('rollBtn').disabled = false;
        document.querySelector('.message-box').classList.remove('winner');
        this.renderBoard();
        this.updatePlayerDisplay();
        this.showMessage('Game Restarted! Player 1\'s Turn');
    }
}

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new SnakeLadderGame();
});