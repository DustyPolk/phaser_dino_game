class Coin extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'coin');
        
        this.scene = scene;
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        
        // Coin properties
        this.speed = window.gameSpeed;
        this.isActive = true;
        this.value = 10;
        
        // Set up physics body
        this.setImmovable(true);
        this.setOrigin(0.5, 0.5);
        
        // Add rotation animation
        this.scene.tweens.add({
            targets: this,
            angle: 360,
            duration: 1000,
            repeat: -1,
            ease: 'Linear'
        });
        
        // Add floating animation
        this.scene.tweens.add({
            targets: this,
            y: this.y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    update() {
        if (!this.isActive) return;
        
        // Move coin to the left
        this.x -= this.speed * this.scene.game.loop.delta / 1000;
        
        // Recycle coin when it goes off screen
        if (this.x < -50) {
            this.recycle();
        }
    }
    
    collect() {
        this.isActive = false;
        this.setActive(false);
        this.setVisible(false);
        
        // Add collection effect
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.5,
            scaleY: 1.5,
            alpha: 0,
            duration: 200,
            onComplete: () => {
                this.recycle();
            }
        });
        
        // Sound removed to avoid AudioContext issues
        
        // Add score
        window.score += this.value;
        
        // Update score text
        if (this.scene.scoreText) {
            this.scene.scoreText.setText('Score: ' + window.score);
        }
    }
    
    recycle() {
        this.isActive = true;
        this.setActive(true);
        this.setVisible(true);
        this.setPosition(850, Phaser.Math.Between(100, 250));
        this.setScale(1);
        this.setAlpha(1);
        this.setAngle(0);
        
        // Restart animations
        this.scene.tweens.add({
            targets: this,
            angle: 360,
            duration: 1000,
            repeat: -1,
            ease: 'Linear'
        });
        
        this.scene.tweens.add({
            targets: this,
            y: this.y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    updateSpeed(newSpeed) {
        this.speed = newSpeed;
    }
}
