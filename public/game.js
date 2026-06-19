class Game2048 {
  constructor() {
    this.board = [];
    this.score = 0;
    this.bestScore = localStorage.getItem('bestScore') || 0;
    this.gameOver = false;
    this.won = false;
    
    this.gameBoard = document.getElementById('gameBoard');
    this.scoreDisplay = document.getElementById('score');
    this.bestDisplay = document.getElementById('best');
    this.statusDisplay = document.getElementById('gameStatus');
    this.newGameBtn = document.getElementById('newGameBtn');
    
    this.bestDisplay.textContent = this.bestScore;
    this.newGameBtn.addEventListener('click', () => this.newGame());
    
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    
    this.newGame();
  }

  async newGame() {
    try {
      const response = await fetch('/api/game/new');
      const data = await response.json();
      
      this.board = data.board;
      this.score = 0;
      this.gameOver = false;
      this.won = false;
      
      this.updateDisplay();
      this.statusDisplay.textContent = '';
    } catch (error) {
      console.error('Error starting new game:', error);
      this.statusDisplay.textContent = '❌ Error starting game';
    }
  }

  async handleKeyPress(e) {
    const keyMap = {
      'ArrowUp': 'up',
      'ArrowDown': 'down',
      'ArrowLeft': 'left',
      'ArrowRight': 'right',
      'w': 'up',
      'W': 'up',
      's': 'down',
      'S': 'down',
      'a': 'left',
      'A': 'left',
      'd': 'right',
      'D': 'right'
    };

    const direction = keyMap[e.key];
    if (direction) {
      e.preventDefault();
      await this.move(direction);
    }
  }

  async move(direction) {
    if (this.gameOver || this.won) return;

    try {
      const response = await fetch('/api/game/move', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          board: this.board,
          direction: direction
        })
      });

      const data = await response.json();

      if (data.moved) {
        this.board = data.board;
        
        // Calculate score based on new tiles
        const newScore = this.calculateScore();
        this.score = newScore;
      }

      this.gameOver = data.gameOver;
      this.won = data.won;

      this.updateDisplay();
      this.checkGameState();
    } catch (error) {
      console.error('Error making move:', error);
    }
  }

  calculateScore() {
    return this.board.reduce((sum, val) => sum + val, 0);
  }

  updateDisplay() {
    this.scoreDisplay.textContent = this.score;

    this.gameBoard.innerHTML = '';
    
    this.board.forEach((value) => {
      const tile = document.createElement('div');
      tile.className = 'tile';
      
      if (value > 0) {
        tile.setAttribute('data-value', value);
        tile.textContent = value;
      }
      
      this.gameBoard.appendChild(tile);
    });
  }

  checkGameState() {
    if (this.won && !this.statusDisplay.dataset.wonShown) {
      this.statusDisplay.textContent = '🎉 You won! Keep going or start a new game.';
      this.statusDisplay.style.color = '#27ae60';
      this.statusDisplay.dataset.wonShown = 'true';
    } else if (this.gameOver) {
      this.statusDisplay.textContent = '💀 Game Over!';
      this.statusDisplay.style.color = '#e74c3c';
      
      if (this.score > this.bestScore) {
        this.bestScore = this.score;
        this.bestDisplay.textContent = this.bestScore;
        localStorage.setItem('bestScore', this.bestScore);
      }
    }
  }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new Game2048();
});
