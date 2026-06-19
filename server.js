const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Game logic endpoint
app.post('/api/game/move', (req, res) => {
  const { board, direction } = req.body;
  
  if (!board || !direction) {
    return res.status(400).json({ error: 'Missing board or direction' });
  }

  const newBoard = moveBoard(board, direction);
  const moved = JSON.stringify(board) !== JSON.stringify(newBoard);
  
  if (moved) {
    addNewTile(newBoard);
  }

  const gameState = {
    board: newBoard,
    moved: moved,
    gameOver: isGameOver(newBoard),
    won: hasWon(newBoard)
  };

  res.json(gameState);
});

// Create a new game
app.get('/api/game/new', (req, res) => {
  const board = createNewBoard();
  res.json({
    board: board,
    gameOver: false,
    won: false
  });
});

// Game logic functions
function createNewBoard() {
  const board = Array(16).fill(0);
  addNewTile(board);
  addNewTile(board);
  return board;
}

function addNewTile(board) {
  const emptyIndexes = board.map((val, idx) => val === 0 ? idx : null).filter(val => val !== null);
  
  if (emptyIndexes.length === 0) return;
  
  const randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];
  board[randomIndex] = Math.random() < 0.9 ? 2 : 4;
}

function moveBoard(board, direction) {
  let newBoard = board.map(val => val);
  
  if (direction === 'left') {
    newBoard = moveLine(newBoard, 'left');
  } else if (direction === 'right') {
    newBoard = moveLine(newBoard, 'right');
  } else if (direction === 'up') {
    newBoard = rotateBoard(newBoard, 'ccw');
    newBoard = moveLine(newBoard, 'left');
    newBoard = rotateBoard(newBoard, 'cw');
  } else if (direction === 'down') {
    newBoard = rotateBoard(newBoard, 'cw');
    newBoard = moveLine(newBoard, 'left');
    newBoard = rotateBoard(newBoard, 'ccw');
  }
  
  return newBoard;
}

function moveLine(board, direction) {
  const newBoard = [...board];
  
  for (let row = 0; row < 4; row++) {
    const startIdx = row * 4;
    const line = newBoard.slice(startIdx, startIdx + 4);
    const movedLine = compress(merge(compress(line)));
    
    for (let col = 0; col < 4; col++) {
      newBoard[startIdx + col] = movedLine[col];
    }
  }
  
  return newBoard;
}

function compress(line) {
  return line.filter(val => val !== 0).concat(Array(4 - line.filter(val => val !== 0).length).fill(0));
}

function merge(line) {
  const merged = [...line];
  
  for (let i = 0; i < 3; i++) {
    if (merged[i] !== 0 && merged[i] === merged[i + 1]) {
      merged[i] *= 2;
      merged[i + 1] = 0;
    }
  }
  
  return merged;
}

function rotateBoard(board, direction) {
  let newBoard = [...board];
  
  for (let rotation = 0; rotation < (direction === 'cw' ? 1 : 3); rotation++) {
    const temp = Array(16);
    for (let i = 0; i < 16; i++) {
      const row = Math.floor(i / 4);
      const col = i % 4;
      const newRow = col;
      const newCol = 3 - row;
      temp[newRow * 4 + newCol] = newBoard[i];
    }
    newBoard = temp;
  }
  
  return newBoard;
}

function isGameOver(board) {
  if (board.some(val => val === 0)) return false;
  
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 4);
    const col = i % 4;
    
    if (col < 3 && board[i] === board[i + 1]) return false;
    if (row < 3 && board[i] === board[i + 4]) return false;
  }
  
  return true;
}

function hasWon(board) {
  return board.some(val => val === 2048);
}

// Start server
app.listen(PORT, () => {
  console.log(`🎮 2048 Game Server running on http://localhost:${PORT}`);
});
