import { randomIntFromRange } from '../../utils/utils.js';

function getVelocity() {
    let velo1 = randomIntFromRange(-7, -4);
    let velo2 = randomIntFromRange(4, 7);
    return Math.random() < 0.5 ? velo1 : velo2;
}

export default class Ball {
    constructor(x, y, radius, color, game) {
        this.x = x;
        this.y = y;
        this.velocity = {
            x: getVelocity(),
            y: getVelocity()
        };
        this.radius = radius;
        this.color = color;
        this.game = game;
    }

    draw() {
        const c = this.game.c;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.fillStyle = this.color;
        c.fill();
        c.closePath();
    }

    update() {
        const canvas = this.game.canvas;
        if (this.x - this.radius < -30 || this.x + this.radius > canvas.width + 30) {
            this.velocity.x = -this.velocity.x;
        }
        if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
            this.velocity.y = -this.velocity.y;
        }
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        this.draw();
    }
}