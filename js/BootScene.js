class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // No loading needed since we create textures procedurally
    }



    createPlayerTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        // Player body (blue rectangle)
        ctx.fillStyle = '#4A90E2';
        ctx.fillRect(8, 8, 16, 20);
        
        // Player head (lighter blue circle)
        ctx.fillStyle = '#7BB3F0';
        ctx.beginPath();
        ctx.arc(16, 12, 6, 0, Math.PI * 2);
        ctx.fill();
        
        this.textures.addCanvas('player', canvas);
    }

    createObstacleTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        // Red obstacle
        ctx.fillStyle = '#E74C3C';
        ctx.fillRect(4, 4, 24, 24);
        
        this.textures.addCanvas('obstacle', canvas);
    }

    createCoinTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        
        // Gold coin
        ctx.fillStyle = '#F1C40F';
        ctx.beginPath();
        ctx.arc(8, 8, 6, 0, Math.PI * 2);
        ctx.fill();
        
        this.textures.addCanvas('coin', canvas);
    }

    createCloudTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        // White cloud
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(16, 20, 12, 0, Math.PI * 2);
        ctx.arc(32, 16, 14, 0, Math.PI * 2);
        ctx.arc(48, 20, 12, 0, Math.PI * 2);
        ctx.fill();
        
        this.textures.addCanvas('cloud', canvas);
    }

    createGroundTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        
        // Green ground
        ctx.fillStyle = '#27AE60';
        ctx.fillRect(0, 0, 800, 32);
        
        // Add some texture
        ctx.fillStyle = '#229954';
        for (let i = 0; i < 800; i += 40) {
            ctx.fillRect(i, 0, 20, 32);
        }
        
        this.textures.addCanvas('ground', canvas);
    }

    createBackgroundTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        
        // Sky gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 800, 400);
        
        this.textures.addCanvas('background', canvas);
    }

    create() {
        // Create textures using Phaser's texture manager
        this.createPlayerTexture();
        this.createObstacleTexture();
        this.createCoinTexture();
        this.createCloudTexture();
        this.createGroundTexture();
        this.createBackgroundTexture();
        
        // Start the start scene
        this.scene.start('StartScene');
    }
}
