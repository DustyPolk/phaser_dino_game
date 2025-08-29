class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // Reset global variables
        window.score = 0;
        window.gameSpeed = 300;
        
        // Create background
        this.createBackground();
        
        // Create ground
        this.createGround();
        
        // Create player
        this.player = new Player(this, 100, 384);
        
        // Create groups for game objects
        this.obstacles = this.physics.add.group();
        this.clouds = this.add.group();
        
        // Create initial game objects
        this.createInitialObjects();
        
        // Set up collision detection
        this.setupCollisions();
        
        // Create UI
        this.createUI();
        
        // Set up input
        this.cursors = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        
        // Also listen for space key directly
        this.input.keyboard.on('keydown-SPACE', () => {
            if (this.gameStarted && !this.gameOver && this.player.body.touching.down && !this.player.isJumping) {
                this.player.jump();
            }
        });
        
        // Game state
        this.gameStarted = true; // Start immediately
        this.gameOver = false;
        this.spawnTimer = 0;
        this.cloudSpawnTimer = 0;
    }
    
    createBackground() {
        // Create scrolling background
        this.background1 = this.add.tileSprite(400, 200, 800, 400, 'background');
        this.background2 = this.add.tileSprite(1200, 200, 800, 400, 'background');
    }
    
    createGround() {
        // Create scrolling ground
        this.ground1 = this.add.tileSprite(400, 384, 800, 32, 'ground');
        this.ground2 = this.add.tileSprite(1200, 384, 800, 32, 'ground');
        
        // Create invisible physics body for ground collision
        this.groundBody = this.physics.add.staticGroup();
        const groundPlatform = this.physics.add.staticImage(400, 400, 'ground');
        groundPlatform.setScale(2, 1); // Make it wider to cover the screen
        groundPlatform.setVisible(false); // Make it invisible
        this.groundBody.add(groundPlatform);
    }
    
    createInitialObjects() {
        // Create initial obstacles (start with just one)
        const obstacle = new Obstacle(this, 850, 384);
        obstacle.reset(); // Make sure it's visible and active
        this.obstacles.add(obstacle);
        
        // Create initial clouds
        for (let i = 0; i < 3; i++) {
            const cloud = new Cloud(this, 900 + (i * 200), Phaser.Math.Between(50, 150));
            this.clouds.add(cloud);
        }
    }
    
    setupCollisions() {
        // Player vs Ground
        this.physics.add.collider(this.player, this.groundBody);
        
        // Obstacles vs Ground (so they don't fall through)
        this.physics.add.collider(this.obstacles, this.groundBody);
        
        // Player vs Obstacles
        this.physics.add.collider(this.player, this.obstacles, () => this.endGame(), null, this);
    }
    
    createUI() {
        // Score text
        this.scoreText = this.add.text(16, 16, 'Score: 0', {
            fontSize: '24px',
            fill: '#fff',
            stroke: '#000',
            strokeThickness: 4
        });
        
        // High score text
        this.highScoreText = this.add.text(16, 50, 'High Score: ' + window.highScore, {
            fontSize: '18px',
            fill: '#fff',
            stroke: '#000',
            strokeThickness: 3
        });
        
        // Instructions
        this.instructionsText = this.add.text(400, 200, 'Press SPACE to jump over obstacles!', {
            fontSize: '20px',
            fill: '#fff',
            stroke: '#000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        // Fade out instructions after 3 seconds
        this.time.delayedCall(3000, () => {
            this.tweens.add({
                targets: this.instructionsText,
                alpha: 0,
                duration: 1000,
                onComplete: () => {
                    this.instructionsText.destroy();
                }
            });
        });
    }
    
    update(time, delta) {
        if (!this.gameStarted || this.gameOver) return;
        
        // Update player
        this.player.update(this.cursors);
        

        

        
        // Update scrolling backgrounds
        this.updateBackgrounds();
        
        // Update game objects
        this.updateGameObjects();
        
        // Spawn new objects
        this.spawnObjects(delta);
        
        // Increase difficulty over time
        this.increaseDifficulty();
        
        // Update score
        this.updateScore();
    }
    
    updateBackgrounds() {
        // Scroll backgrounds
        this.background1.tilePositionX += window.gameSpeed * 0.1 * this.game.loop.delta / 1000;
        this.background2.tilePositionX += window.gameSpeed * 0.1 * this.game.loop.delta / 1000;
        
        // Scroll ground
        this.ground1.tilePositionX += window.gameSpeed * this.game.loop.delta / 1000;
        this.ground2.tilePositionX += window.gameSpeed * this.game.loop.delta / 1000;
    }
    
    updateGameObjects() {
        // Update obstacles
        this.obstacles.getChildren().forEach(obstacle => {
            obstacle.update();
        });
        

        
        // Update clouds
        this.clouds.getChildren().forEach(cloud => {
            cloud.update();
        });
    }
    
    spawnObjects(delta) {
        // Spawn obstacles (like dinosaur game - random intervals)
        this.spawnTimer += delta;
        const minSpawnTime = Math.max(800, 2000 - (window.gameSpeed - 300) * 2); // Faster spawning
        const maxSpawnTime = Math.max(1500, 3500 - (window.gameSpeed - 300) * 3);
        
        if (this.spawnTimer > Phaser.Math.Between(minSpawnTime, maxSpawnTime)) {
            this.spawnObstacle();
            this.spawnTimer = 0;
        }
        
        // Spawn clouds
        this.cloudSpawnTimer += delta;
        if (this.cloudSpawnTimer > 4000) { // Spawn every 4 seconds
            this.spawnCloud();
            this.cloudSpawnTimer = 0;
        }
    }
    
    spawnObstacle() {
        const obstacle = new Obstacle(this, 850, 384);
        obstacle.reset(); // Make sure it's visible and active
        this.obstacles.add(obstacle);
    }
    

    
    spawnCloud() {
        const cloud = new Cloud(this, 900, Phaser.Math.Between(50, 150));
        this.clouds.add(cloud);
    }
    
    increaseDifficulty() {
        // Increase speed every 10 seconds
        const timeElapsed = this.time.now - this.time.startTime;
        const newSpeed = 300 + Math.floor(timeElapsed / 10000) * 50;
        
        if (newSpeed !== window.gameSpeed) {
            window.gameSpeed = newSpeed;
            
            // Update all objects with new speed
            this.obstacles.getChildren().forEach(obstacle => {
                obstacle.updateSpeed(window.gameSpeed);
            });
            

            
            this.clouds.getChildren().forEach(cloud => {
                cloud.updateSpeed(window.gameSpeed);
            });
        }
    }
    
    updateScore() {
        // Add points for survival (like dinosaur game)
        window.score += 1;
        this.scoreText.setText('Score: ' + Math.floor(window.score / 10)); // Divide by 10 for cleaner numbers
    }
    

    
    endGame() {
        if (this.gameOver) return;
        
        this.gameOver = true;
        this.player.die();
        
        // Update high score
        if (window.score > window.highScore) {
            window.highScore = window.score;
            localStorage.setItem('highScore', window.highScore);
            this.highScoreText.setText('High Score: ' + window.highScore);
        }
        
        // Remove instructions text if it still exists
        if (this.instructionsText) {
            this.instructionsText.destroy();
        }
        
        // Show game over text
        this.gameOverText = this.add.text(400, 150, 'GAME OVER', {
            fontSize: '48px',
            fill: '#ff0000',
            stroke: '#000',
            strokeThickness: 6
        }).setOrigin(0.5);
        
        this.restartText = this.add.text(400, 220, 'Press SPACE to restart', {
            fontSize: '24px',
            fill: '#fff',
            stroke: '#000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        // Listen for restart
        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('StartScene');
        });
    }
}
