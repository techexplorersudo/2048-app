# 2048 Game - Docker Web Application

A fully functional 2048 game built with Node.js, Express, and vanilla JavaScript, containerized with Docker for easy deployment.

## 🎮 Features

- **Classic 2048 Gameplay**: Join tiles and reach 2048
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Score Tracking**: Keep track of current score and best score (saved in localStorage)
- **Multiple Controls**: Use arrow keys or WASD to play
- **RESTful API**: Backend API for game logic
- **Docker Support**: Easy deployment with Docker and Docker Compose
- **Modern UI**: Beautiful gradient background and tile styling

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Containerization**: Docker & Docker Compose
- **Runtime**: Node.js 18 Alpine

## 📋 Prerequisites

- Docker and Docker Compose (for containerized deployment)
- OR Node.js 14+ and npm (for local development)

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/techexplorersudo/2048-app.git
cd 2048-app

# Build and run with Docker Compose
docker-compose up --build

# Access the game at http://localhost:3000
```

### Option 2: Local Development

```bash
# Clone the repository
git clone https://github.com/techexplorersudo/2048-app.git
cd 2048-app

# Install dependencies
npm install

# Start the development server
npm start

# Access the game at http://localhost:3000
```

For development with auto-reload:
```bash
npm run dev
```

## 🎮 How to Play

1. **Objective**: Combine tiles with the same number to get 2048
2. **Controls**:
   - Use **Arrow Keys** (↑ ↓ ← →) to move tiles
   - Or use **WASD** keys for movement
3. **Merging**: When two tiles with the same number touch, they merge into one tile with their sum
4. **Score**: Your score increases with each merge
5. **Game Over**: When no more moves are possible and no empty spaces remain
6. **Win Condition**: Reach the 2048 tile (you can continue playing after winning)

## 📁 Project Structure

```
2048-app/
├── public/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # CSS styling
│   └── game.js             # Frontend game logic
├── server.js               # Express server and backend logic
├── package.json            # Project dependencies
├── Dockerfile              # Docker image configuration
├── docker-compose.yml      # Docker Compose configuration
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## 🔌 API Endpoints

### Start a New Game
```
GET /api/game/new
```
Returns: New game board and initial state

### Make a Move
```
POST /api/game/move
```
Request body:
```json
{
  "board": [0, 2, 0, 0, ...],
  "direction": "up|down|left|right"
}
```
Returns: Updated board, moved status, game over, and won status

## 🐳 Docker Commands

```bash
# Build the image
docker build -t 2048-app .

# Run the container
docker run -p 3000:3000 2048-app

# Using Docker Compose
docker-compose up
docker-compose down
docker-compose logs -f
```

## 🔍 Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 👨‍💻 Author

Created by techexplorersudo

---

**Enjoy the game! 🎮**
