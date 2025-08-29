class Obstacle extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'obstacle');
        
        this.scene = scene;
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        
        // Obstacle properties
        this.speed = window.gameSpeed;
        this.isActive = true;
        
        // Set up physics body
        this.setImmovable(true);
        this.setOrigin(0.5, 1);
        
        // Make obstacles bigger and more visible
        this.setScale(2, 2); // Make them bigger
        
        // No rotation for cleaner look
        this.setAngle(0);
        
        // Adjust collision body to match visual size better
        this.body.setSize(40, 40); // Smaller collision box for 2x scaled obstacle
        this.body.setOffset(12, 24); // Center the collision box
    }
    
    update() {
        if (!this.isActive) return;
        
        // Move obstacle to the left
        this.x -= this.speed * this.scene.game.loop.delta / 1000;
        
        // Recycle obstacle when it goes off screen
        if (this.x < -50) {
            this.recycle();
        }
    }
    
    recycle() {
        this.isActive = false;
        this.setPosition(850, 384);
        this.setActive(false);
        this.setVisible(false);
    }
    
    reset() {
        this.isActive = true;
        this.setActive(true);
        this.setVisible(true);
        this.setPosition(850, 384);
        this.setScale(2, 2); // Keep them big
        this.setAngle(0); // No rotation
        
        // Ensure collision body is properly sized
        this.body.setSize(40, 40);
        this.body.setOffset(12, 24);
    }
    
    updateSpeed(newSpeed) {
        this.speed = newSpeed;
    }
}
