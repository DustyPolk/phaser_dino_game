class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player');
        
        this.scene = scene;
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        
        // Player properties
        this.jumpVelocity = -600; // Increased jump height
        this.isJumping = false;
        this.isAlive = true;
        
        // Set up physics body
        this.setCollideWorldBounds(true);
        this.setBounce(0.1);
        this.setGravityY(800);
        
        // Set origin to bottom center for better ground collision
        this.setOrigin(0.5, 1);
        
        // Set initial position to be on the ground
        this.setPosition(x, y);
        
        // Adjust collision body to match visual size better
        this.body.setSize(20, 20); // Smaller collision box
        this.body.setOffset(6, 12); // Center the collision box
        
        // Sound will be added later when user interacts
        this.jumpSound = null;
    }
    
    update(cursors) {
        if (!this.isAlive) return;
        
        // Reset jumping flag when touching ground
        if (this.body.touching.down) {
            this.isJumping = false;
        }
        
        // Handle jumping - only when space is pressed and on ground
        if (cursors.space.isDown && this.body.touching.down && !this.isJumping) {
            this.jump();
        }
        
        // Debug: Check if player is on ground
        if (this.body.touching.down) {
            // Player is on ground, can jump
        }
    }
    
    jump() {
        this.setVelocityY(this.jumpVelocity);
        this.isJumping = true;
        
        // Add a small visual effect
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.1,
            scaleY: 0.9,
            duration: 100,
            yoyo: true
        });
    }
    
    die() {
        this.isAlive = false;
        this.setTint(0xff0000);
        
        // Add death animation
        this.scene.tweens.add({
            targets: this,
            angle: 90,
            duration: 500,
            ease: 'Power2'
        });
        
        // Stop player movement
        this.setVelocityX(0);
        this.setVelocityY(0);
    }
    
    reset() {
        this.isAlive = true;
        this.isJumping = false;
        this.clearTint();
        this.setAngle(0);
        this.setScale(1);
        this.setPosition(100, 384);
        this.setVelocity(0, 0);
    }
}
