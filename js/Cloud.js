class Cloud extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'cloud');
        
        this.scene = scene;
        this.scene.add.existing(this);
        
        // Cloud properties
        this.speed = window.gameSpeed * 0.3; // Slower than obstacles for parallax effect
        this.isActive = true;
        
        // Add some variety to clouds
        this.setScale(Phaser.Math.FloatBetween(0.5, 1.5));
        this.setAlpha(Phaser.Math.FloatBetween(0.3, 0.8));
        
        // Random starting position
        this.setPosition(x, Phaser.Math.Between(50, 150));
    }
    
    update() {
        if (!this.isActive) return;
        
        // Move cloud to the left (slower than obstacles)
        this.x -= this.speed * this.scene.game.loop.delta / 1000;
        
        // Recycle cloud when it goes off screen
        if (this.x < -100) {
            this.recycle();
        }
    }
    
    recycle() {
        this.isActive = false;
        this.setPosition(900, Phaser.Math.Between(50, 150));
        this.setActive(false);
        this.setVisible(false);
    }
    
    reset() {
        this.isActive = true;
        this.setActive(true);
        this.setVisible(true);
        this.setPosition(900, Phaser.Math.Between(50, 150));
        this.setScale(Phaser.Math.FloatBetween(0.5, 1.5));
        this.setAlpha(Phaser.Math.FloatBetween(0.3, 0.8));
    }
    
    updateSpeed(newSpeed) {
        this.speed = newSpeed * 0.3; // Keep parallax ratio
    }
}
