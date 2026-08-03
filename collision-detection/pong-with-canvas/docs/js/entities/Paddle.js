export default class Paddle {
    constructor(x, y, width, height, color, game) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.game = game;
        this.roundedRadius = 10;
        this.isColliding = false;
    }

    draw() {
        const c = this.game.c;
        c.beginPath();
        const r = Math.min(this.roundedRadius, this.width / 2, this.height / 2);
        c.moveTo(this.x + r, this.y);
        c.lineTo(this.x + this.width - r, this.y);
        c.arcTo(this.x + this.width, this.y, this.x + this.width, this.y + r, r);
        c.lineTo(this.x + this.width, this.y + this.height - r);
        c.arcTo(this.x + this.width, this.y + this.height, this.x + this.width - r, this.y + this.height, r);
        c.lineTo(this.x + r, this.y + this.height);
        c.arcTo(this.x, this.y + this.height, this.x, this.y + this.height - r, r);
        c.lineTo(this.x, this.y + r);
        c.arcTo(this.x, this.y, this.x + r, this.y, r);
        c.closePath();

        c.save();
        c.fillStyle = this.color;
        c.fill();
        c.lineWidth = 1;
        c.strokeStyle = 'white';
        c.stroke();
        c.restore();
    }

    update(speed) {
        if (speed !== 0) {
            this.y += speed;
        }

        const canvas = this.game.canvas;
        this.y = Math.max(5, Math.min(this.y, canvas.height - this.height - 10));

        this.draw();
    }
}