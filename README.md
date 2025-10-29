# 🐍 Minecraft Snake Game

A Minecraft-styled implementation of the classic Snake game, built with vanilla HTML5, CSS3, and JavaScript following Flask application architecture patterns.

## 🎮 Features

- **Minecraft Visual Style**: Pixelated blocks with 3D effects and retro aesthetics
- **Classic Gameplay**: Grow your snake by eating apples, avoid walls and self-collision
- **Real-time Score Tracking**: Live score updates with game state management
- **Responsive Design**: Works on desktop and mobile devices
- **GitHub Pages Ready**: Zero-dependency hosting, pure vanilla technologies

## 🕹️ How to Play

- Use **Arrow Keys** to control the snake direction
- Eat red apples to grow your snake and increase score
- Avoid hitting walls or your own body
- Click **Play Again** to restart after game over
- Snake cannot immediately reverse direction (prevents accidental death)

## 🚀 Local Development

1. Clone this repository
2. Open `index.html` in your browser
3. Start playing immediately!

No build process, dependencies, or server required - pure client-side implementation.

## 🎯 Architecture

This project follows modular design patterns inspired by Flask applications:

### State Management
- **Centralized Game State**: `gameState` object manages all game data (similar to Flask's `scores` dictionary)
- **Reset Functionality**: Game reset mirrors Flask's route-based state reset pattern
- **In-memory Storage**: Scores persist during session, reset on page reload (intentional design)

### Event-Driven Design
- **Input Validation**: Direction changes validated against allowed moves (like Flask's choice validation)
- **Error Handling**: Collision detection with graceful game-over handling
- **JSON-like Responses**: Functions return structured data for UI updates

### Rendering Pipeline
- **Separate Render Functions**: Modular drawing functions for different game elements
- **Configuration Constants**: `GAME_CONFIG` object centralizes game settings (like Flask's `CHOICES`)
- **Color Utilities**: Helper functions for Minecraft-style 3D block effects

## 📱 Browser Compatibility

- Chrome/Chromium 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🎨 Customization

Easy to modify through centralized configuration:

```javascript
const GAME_CONFIG = {
    GRID_SIZE: 20,           // Game board dimensions
    INITIAL_SPEED: 150,      // Snake movement speed (ms)
    COLORS: {                // Minecraft color scheme
        snake: '#00ff00',
        apple: '#ff0000',
        background: '#228b22'
    }
};
```

## 🔧 Code Quality

- **Well-commented functions** explaining game logic and rendering
- **Clear naming conventions** (drawSnake, checkCollision, generateApple)
- **Modular architecture** with separation of concerns
- **Input validation** preventing invalid moves and edge cases

## 🚀 GitHub Pages Deployment

Ready for immediate deployment:
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Game available at `https://username.github.io/minecraft-snake-game`

Built with ❤️ using vanilla web technologies and Flask-inspired architecture!
