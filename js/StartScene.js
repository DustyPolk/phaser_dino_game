class StartScene extends Phaser.Scene {
    constructor() {
        super({ key: 'StartScene' });
    }

    create() {
        // Create background
        this.createBackground();
        
        // Create title
        this.add.text(400, 100, 'DINO RUNNER', {
            fontSize: '48px',
            fill: '#fff',
            stroke: '#000',
            strokeThickness: 6
        }).setOrigin(0.5);
        
        // Create subtitle
        this.add.text(400, 160, 'Firefox Dinosaur Game Clone', {
            fontSize: '20px',
            fill: '#ccc',
            stroke: '#000',
            strokeThickness: 2
        }).setOrigin(0.5);
        
        // Show high score
        this.add.text(400, 200, 'High Score: ' + (window.highScore || 0), {
            fontSize: '24px',
            fill: '#ffff00',
            stroke: '#000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        // Create start button
        this.startButton = this.add.text(400, 280, 'Press SPACE to Start', {
            fontSize: '28px',
            fill: '#00ff00',
            stroke: '#000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // Add button hover effect
        this.startButton.setInteractive();
        this.startButton.on('pointerover', () => {
            this.startButton.setScale(1.1);
        });
        this.startButton.on('pointerout', () => {
            this.startButton.setScale(1);
        });
        this.startButton.on('pointerdown', () => {
            this.startGame();
        });
        
        // Instructions
        this.add.text(400, 340, 'Jump over obstacles to survive!', {
            fontSize: '18px',
            fill: '#fff',
            stroke: '#000',
            strokeThickness: 2
        }).setOrigin(0.5);
        
        // Listen for space key
        this.input.keyboard.on('keydown-SPACE', () => {
            this.startGame();
        });
        
        // Add some visual flair
        this.addPulsingEffect();
    }
    
    createBackground() {
        // Create scrolling background
        this.background1 = this.add.tileSprite(400, 200, 800, 400, 'background');
        this.background2 = this.add.tileSprite(1200, 200, 800, 400, 'background');
        
        // Create ground
        this.ground1 = this.add.tileSprite(400, 384, 800, 32, 'ground');
        this.ground2 = this.add.tileSprite(1200, 384, 800, 32, 'ground');
    }
    
    addPulsingEffect() {
        // Add pulsing effect to start button
        this.tweens.add({
            targets: this.startButton,
            alpha: 0.7,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
        
        // Slow background scroll
        this.tweens.add({
            targets: [this.background1, this.background2],
            tilePositionX: -800,
            duration: 10000,
            repeat: -1,
            ease: 'Linear'
        });
        
        this.tweens.add({
            targets: [this.ground1, this.ground2],
            tilePositionX: -800,
            duration: 5000,
            repeat: -1,
            ease: 'Linear'
        });
    }
    
    startGame() {
        this.scene.start('GameScene');
    }
}
