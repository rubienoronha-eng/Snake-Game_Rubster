// Game Configuration - Following Flask app's constant pattern
const GAME_CONFIG = {
    GRID_SIZE: 20,
    CANVAS_SIZE: 400,
    INITIAL_SPEED: 150,
    COLORS: {
        background: '#228b22',
        snake: '#00ff00',
        snakeOutline: '#008000',
        apple: '#ff0000',
        appleOutline: '#cc0000',
        border: '#654321'
    }
};

// Game State - Similar to Flask's scores dictionary pattern
let gameState = {
    snake: [
        {x: 10, y: 10},
        {x: 9, y: 10},
        {x: 8, y: 10}
    ],
    direction: {x: 1, y: 0},
    apple: {x: 15, y: 15},
    score: 0,
    gameRunning: false,
    gameLoop: null
};

// DOM Elements
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreElement = document.getElementById('finalScore');
const playAgainBtn = document.getElementById('playAgainBtn');

// Initialize Game - Following Flask's main execution pattern
function initializeGame() {
    resetGame();
    setupEventListeners();
    startGameLoop();
}

// Reset Game State - Similar to Flask's score reset on index route
function resetGame() {
    gameState.snake = [
        {x: 10, y: 10},
        {x: 9, y: 10},
        {x: 8, y: 10}
    ];
    gameState.direction = {x: 1, y: 0};
    gameState.score = 0;
    gameState.gameRunning = true;
    
    generateApple();
    updateScoreDisplay();
    hideGameOverScreen();
}

// Apple Generation - Following Flask's random choice pattern
function generateApple() {
    let newApple;
    do {
        newApple = {
            x: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
            y: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE)
        };
    } while (isPositionOnSnake(newApple));
    
    gameState.apple = newApple;
}

// Position Validation - Similar to Flask's choice validation
function isPositionOnSnake(position) {
    return gameState.snake.some(segment => 
        segment.x === position.x && segment.y === position.y
    );
}

// Game Loop - Main execution similar to Flask's request handling
function gameLoop() {
    if (!gameState.gameRunning) return;
    
    updateSnakePosition();
    
    if (checkCollisions()) {
        endGame();
        return;
    }
    
    if (checkAppleCollision()) {
        handleAppleEaten();
    }
    
    render();
}

// Snake Movement - Core game logic
function updateSnakePosition() {
    const head = {...gameState.snake[0]};
    head.x += gameState.direction.x;
    head.y += gameState.direction.y;
    
    gameState.snake.unshift(head);
    
    if (!checkAppleCollision()) {
        gameState.snake.pop();
    }
}

// Collision Detection - Similar to Flask's winner determination logic
function checkCollisions() {
    const head = gameState.snake[0];
    
    if (head.x < 0 || head.x >= GAME_CONFIG.GRID_SIZE || 
        head.y < 0 || head.y >= GAME_CONFIG.GRID_SIZE) {
        return true;
    }
    
    for (let i = 1; i < gameState.snake.length; i++) {
        if (head.x === gameState.snake[i].x && head.y === gameState.snake[i].y) {
            return true;
        }
    }
    
    return false;
}

// Apple Collision - Following Flask's game result pattern
function checkAppleCollision() {
    const head = gameState.snake[0];
    return head.x === gameState.apple.x && head.y === gameState.apple.y;
}

// Handle Apple Eaten - Similar to Flask's score increment
function handleAppleEaten() {
    gameState.score++;
    updateScoreDisplay();
    generateApple();
}

// Rendering Functions - Minecraft block style
function render() {
    clearCanvas();
    drawSnake();
    drawApple();
}

function clearCanvas() {
    ctx.fillStyle = GAME_CONFIG.COLORS.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
    gameState.snake.forEach((segment, index) => {
        const x = segment.x * (GAME_CONFIG.CANVAS_SIZE / GAME_CONFIG.GRID_SIZE);
        const y = segment.y * (GAME_CONFIG.CANVAS_SIZE / GAME_CONFIG.GRID_SIZE);
        const size = GAME_CONFIG.CANVAS_SIZE / GAME_CONFIG.GRID_SIZE;
        
        drawMinecraftBlock(x, y, size, GAME_CONFIG.COLORS.snake, GAME_CONFIG.COLORS.snakeOutline);
        
        if (index === 0) {
            drawSnakeEyes(x, y, size);
        }
    });
}

function drawApple() {
    const x = gameState.apple.x * (GAME_CONFIG.CANVAS_SIZE / GAME_CONFIG.GRID_SIZE);
    const y = gameState.apple.y * (GAME_CONFIG.CANVAS_SIZE / GAME_CONFIG.GRID_SIZE);
    const size = GAME_CONFIG.CANVAS_SIZE / GAME_CONFIG.GRID_SIZE;
    
    drawMinecraftBlock(x, y, size, GAME_CONFIG.COLORS.apple, GAME_CONFIG.COLORS.appleOutline);
}

// Minecraft Block Rendering
function drawMinecraftBlock(x, y, size, fillColor, borderColor) {
    ctx.fillStyle = fillColor;
    ctx.fillRect(x, y, size, size);
    
    ctx.fillStyle = lightenColor(fillColor, 0.3);
    ctx.fillRect(x, y, size, 2);
    ctx.fillRect(x, y, 2, size);
    
    ctx.fillStyle = darkenColor(fillColor, 0.3);
    ctx.fillRect(x, y + size - 2, size, 2);
    ctx.fillRect(x + size - 2, y, 2, size);
    
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
}

function drawSnakeEyes(x, y, size) {
    const eyeSize = size / 8;
    const eyeOffset = size / 4;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + eyeOffset, y + eyeOffset, eyeSize, eyeSize);
    ctx.fillRect(x + size - eyeOffset - eyeSize, y + eyeOffset, eyeSize, eyeSize);
    
    ctx.fillStyle = '#000000';
    ctx.fillRect(x + eyeOffset + 1, y + eyeOffset + 1, eyeSize - 2, eyeSize - 2);
    ctx.fillRect(x + size - eyeOffset - eyeSize + 1, y + eyeOffset + 1, eyeSize - 2, eyeSize - 2);
}

// Color Utilities
function lightenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent * 100);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

function darkenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent * 100);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R > 255 ? 255 : R < 0 ? 0 : R) * 0x10000 +
        (G > 255 ? 255 : G < 0 ? 0 : G) * 0x100 +
        (B > 255 ? 255 : B < 0 ? 0 : B)).toString(16).slice(1);
}

// Event Handlers - Following Flask's input validation pattern
function handleKeyPress(event) {
    if (!gameState.gameRunning) return;
    
    const keyDirections = {
        'ArrowUp': {x: 0, y: -1},
        'ArrowDown': {x: 0, y: 1},
        'ArrowLeft': {x: -1, y: 0},
        'ArrowRight': {x: 1, y: 0}
    };
    
    const newDirection = keyDirections[event.key];
    
    if (newDirection && !isOppositeDirection(newDirection)) {
        gameState.direction = newDirection;
    }
}

// Direction Validation - Prevents immediate reversal
function isOppositeDirection(newDirection) {
    return (gameState.direction.x === -newDirection.x && 
            gameState.direction.y === -newDirection.y);
}

// Game Management Functions
function startGameLoop() {
    if (gameState.gameLoop) {
        clearInterval(gameState.gameLoop);
    }
    gameState.gameLoop = setInterval(gameLoop, GAME_CONFIG.INITIAL_SPEED);
}

function endGame() {
    gameState.gameRunning = false;
    clearInterval(gameState.gameLoop);
    showGameOverScreen();
}

// UI Updates
function updateScoreDisplay() {
    scoreElement.textContent = gameState.score;
}

function showGameOverScreen() {
    finalScoreElement.textContent = gameState.score;
    gameOverScreen.classList.remove('hidden');
}

function hideGameOverScreen() {
    gameOverScreen.classList.add('hidden');
}

// Event Listeners Setup
function setupEventListeners() {
    document.addEventListener('keydown', handleKeyPress);
    playAgainBtn.addEventListener('click', () => {
        resetGame();
        startGameLoop();
    });
}

// Initialize game when page loads
window.addEventListener('DOMContentLoaded', initializeGame);
