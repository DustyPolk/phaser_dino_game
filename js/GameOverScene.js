class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    create() {
        // Create background
        this.add.rectangle(400, 200, 800, 400, 0x000000, 0.8);
        
        // Game Over title
        this.add.text(400, 100, 'GAME OVER', {
            fontSize: '64px',
            fill: '#ff0000',
            stroke: '#000',
            strokeThickness: 8
        }).setOrigin(0.5);
        
        // Final score
        this.add.text(400, 180, 'Final Score: ' + window.score, {
            fontSize: '32px',
            fill: '#ffffff',
            stroke: '#000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // High score
        if (window.score >= window.highScore) {
            this.add.text(400, 220, 'NEW HIGH SCORE!', {
                fontSize: '24px',
                fill: '#ffff00',
                stroke: '#000',
                strokeThickness: 3
            }).setOrigin(0.5);
        } else {
            this.add.text(400, 220, 'High Score: ' + window.highScore, {
                fontSize: '24px',
                fill: '#ffffff',
                stroke: '#000',
                strokeThickness: 3
            }).setOrigin(0.5);
        }
        
        // Restart button
        const restartButton = this.add.text(400, 280, 'Press SPACE to Play Again', {
            fontSize: '24px',
            fill: '#00ff00',
            stroke: '#000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        // Add button hover effect
        restartButton.setInteractive();
        restartButton.on('pointerover', () => {
            restartButton.setScale(1.1);
        });
        restartButton.on('pointerout', () => {
            restartButton.setScale(1);
        });
        restartButton.on('pointerdown', () => {
            this.restartGame();
        });
        
        // Listen for space key
        this.input.keyboard.once('keydown-SPACE', () => {
            this.restartGame();
        });
        
        // Add some visual effects
        this.addParticles();
    }
    
    addParticles() {
        // Create particle emitter for visual effect
        const particles = this.add.particles('coin');
        
        const emitter = particles.createEmitter({
            speed: { min: 50, max: 150 },
            angle: { min: 0, max: 360 },
            scale: { start: 0.5, end: 0 },
            alpha: { start: 1, end: 0 },
            lifespan: 2000,
            frequency: 100,
            quantity: 1
        });
        
        // Position emitter at center
        emitter.setPosition(400, 200);
        
        // Stop emitting after 3 seconds
        this.time.delayedCall(3000, () => {
            emitter.stop();
        });
    }
    
    restartGame() {
        // Reset global variables
        window.score = 0;
        window.gameSpeed = 300;
        
        // Start the game scene
        this.scene.start('GameScene');
    }
}
