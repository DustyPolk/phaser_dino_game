# Infinite Runner Game

A fun infinite runner game built with Phaser 3, inspired by the "Phaser by Example" book. Run, jump, collect coins, and avoid obstacles in this endless adventure!

## Features

- **Infinite Scrolling**: Endless gameplay with procedurally generated obstacles and coins
- **Smooth Physics**: Realistic jumping mechanics with gravity and collision detection
- **Progressive Difficulty**: Game speed increases over time for added challenge
- **Score System**: Collect coins for points and compete for high scores
- **Parallax Background**: Beautiful scrolling clouds and backgrounds
- **Sound Effects**: Audio feedback for jumping and coin collection
- **High Score Persistence**: Your best score is saved locally

## How to Run

1. **Simple Setup**: Just open `index.html` in your web browser!
   - No build tools required
   - No server setup needed
   - Works offline

2. **Local Server** (Optional): For development, you can use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in Browser**: Navigate to `http://localhost:8000` (if using server) or just open the HTML file directly.

## How to Play

### Controls
- **SPACE** - Jump
- **SPACE** (when game over) - Restart game

### Gameplay
1. **Jump** over red obstacles to avoid them
2. **Collect** golden coins for points
3. **Survive** as long as possible
4. **Watch out** - the game gets faster over time!

### Scoring
- **Survival Points**: 1 point per frame survived
- **Coin Collection**: 10 points per coin
- **High Score**: Your best score is automatically saved

## Game Architecture

The game is built using a modular approach with separate classes for each game object:

### Core Classes
- **`Player`**: Handles player movement, jumping, and collision
- **`Obstacle`**: Manages obstacle spawning and recycling
- **`Coin`**: Handles coin collection and scoring
- **`Cloud`**: Creates parallax background effects

### Scenes
- **`BootScene`**: Asset loading and initialization
- **`GameScene`**: Main gameplay logic
- **`GameOverScene`**: End game screen and restart

### Key Features
- **Object Pooling**: Efficient recycling of game objects
- **Procedural Generation**: Dynamic obstacle and coin placement
- **Smooth Animations**: Tween-based visual effects
- **Responsive Design**: Scales to fit different screen sizes

## Customization

### Easy Modifications
- **Game Speed**: Change `window.gameSpeed` in `game.js`
- **Jump Height**: Modify `jumpVelocity` in `Player.js`
- **Spawn Rates**: Adjust timing in `GameScene.js`
- **Colors**: Update the canvas drawing functions in `BootScene.js`

### Adding New Features
- **Power-ups**: Create new collectible items
- **Different Obstacles**: Add various obstacle types
- **Background Themes**: Create new background textures
- **Sound Effects**: Add more audio feedback

## Browser Compatibility

- **Chrome**: ✅ Full support
- **Firefox**: ✅ Full support
- **Safari**: ✅ Full support
- **Edge**: ✅ Full support
- **Mobile Browsers**: ✅ Touch controls supported

## Performance

The game is optimized for smooth 60fps gameplay:
- Efficient object recycling
- Minimal DOM manipulation
- Optimized collision detection
- Hardware-accelerated rendering

## Credits

Based on the "Phaser by Example" book by Pello Xabier Altadill & Richard Davey
- **Phaser Framework**: Created by Richard Davey
- **Game Design**: Inspired by classic infinite runners
- **Art Assets**: Procedurally generated using HTML5 Canvas

## License

This project is open source and available under the MIT License.

---

**Have fun playing!** 🎮
