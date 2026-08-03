import Ball from './entities/Ball.js';
import Paddle from './entities/Paddle.js';
import InputHandler from './InputHandler.js';
import { randomColor } from '../utils/utils.js';
import { color10 } from '../utils/colorArrays.js';

export default class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.c = canvas.getContext('2d');

        this.score1 = 0;
        this.score2 = 0;
        this.scoreLeft = document.getElementById("score-left");
        this.scoreRight = document.getElementById("score-right");

        this.gameStarted = false;

        this.input = new InputHandler(this);

        this.mouse = {
            x: canvas.width / 2,
            y: canvas.height / 2
        };

        addEventListener('mousemove', (event) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = event.clientX - rect.left;
            this.mouse.y = event.clientY - rect.top;
        });

        this.setCanvasDimensions();
    }

    setCanvasDimensions() {
        if (innerWidth <= 925) {
            this.canvas.width = innerHeight * 0.9;
            this.canvas.height = innerWidth * 0.9;
        } else {
            this.canvas.width = innerWidth - 400;
            this.canvas.height = innerHeight - 100;
        }
    }

    init() {
        let paddleWidth = this.canvas.width * 0.009;
        let paddleHeight = this.canvas.height * 0.15;

        if (paddleWidth < 5) paddleWidth = 5;
        if (paddleHeight < 15) paddleHeight = 15;

        this.leftPaddle = new Paddle(20, (this.canvas.height / 2) - (paddleHeight / 2), paddleWidth, paddleHeight, '#ff0055', this);
        this.rightPaddle = new Paddle(this.canvas.width - 20 - paddleWidth, (this.canvas.height / 2) - (paddleHeight / 2), paddleWidth, paddleHeight, '#00f2ff', this);

        this.ballArray = [];
        for (let i = 0; i < 1; i++) {
            let radius = this.canvas.width * 0.015;
            if (radius < 10) radius = 10;
            let x = this.canvas.width / 2;
            let y = this.canvas.height / 2;
            this.ballArray.push(new Ball(x, y, radius, randomColor(color10), this));
        }
    }

    update() {
        if (this.gameStarted) {
            this.leftPaddle.update(this.input.paddleSpeed.left);
            this.rightPaddle.update(this.input.paddleSpeed.right);

            for (let i = 0; i < this.ballArray.length; i++) {
                this.checkPaddleCollision(this.ballArray[i], this.leftPaddle, "left");
                this.checkPaddleCollision(this.ballArray[i], this.rightPaddle, "right");
                this.checkScoring(this.ballArray[i]);
                this.ballArray[i].update();
            }
        }
    }

    draw() {
        this.c.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.c.save();
        this.c.beginPath();
        this.c.lineWidth = 3;
        this.c.strokeStyle = '#0f3460';
        this.c.setLineDash([10, 5]);
        this.c.moveTo(this.canvas.width / 2, 0);
        this.c.lineTo(this.canvas.width / 2, this.canvas.height);
        this.c.stroke();
        this.c.restore();

        if (this.gameStarted) {
            this.leftPaddle.draw();
            this.rightPaddle.draw();
            for (let i = 0; i < this.ballArray.length; i++) {
                this.ballArray[i].draw();
            }
        } else {
            this.leftPaddle.draw();
            this.rightPaddle.draw();

            if (innerWidth > 925) {
                this.c.save();
                this.c.fillStyle = '#00ff9d';
                this.c.font = '20px "Press Start 2P"';
                this.c.textAlign = 'center';
                this.c.fillText('Press SPACE to start', this.canvas.width / 2, this.canvas.height - 50);
                this.c.restore();
            }

            for (let i = 0; i < this.ballArray.length; i++) {
                this.ballArray[i].draw();
            }
        }

        this.c.textAlign = 'center';
        this.c.textBaseline = 'middle';
        this.c.fillStyle = 'white';
        this.c.fillText('dattebayo', this.mouse.x, this.mouse.y);
    }

    checkPaddleCollision(ball, paddle, side) {
        const ballLeft = ball.x - ball.radius;
        const ballRight = ball.x + ball.radius;
        const ballTop = ball.y - ball.radius;
        const ballBottom = ball.y + ball.radius;

        const paddleLeft = paddle.x;
        const paddleRight = paddle.x + paddle.width;
        const paddleTop = paddle.y;
        const paddleBottom = paddle.y + paddle.height;

        const HIT_MULTIPLIER = 1.05;
        const MAX_SPEED = 25;

        // AABB overlap
        if (
            ballRight > paddleLeft &&
            ballLeft < paddleRight &&
            ballBottom > paddleTop &&
            ballTop < paddleBottom
        ) {
            console.log("paddle collision");

            ball.velocity.x *= -1;

            if (Math.abs(ball.velocity.x) < MAX_SPEED) {
                ball.velocity.x *= HIT_MULTIPLIER;
                ball.velocity.y *= HIT_MULTIPLIER;
            }

            if (side === "left") {
                ball.x = paddleRight + ball.radius;
            } else {
                ball.x = paddleLeft - ball.radius;
            }
        }
    }

    checkScoring(ball) {
        if (ball.x + ball.radius > this.canvas.width) {
            this.score1++;
            this.scoreLeft.innerText = this.score1.toString();
            this.init();
        }
        if (ball.x - ball.radius < 0) {
            this.score2++;
            this.scoreRight.innerText = this.score2.toString();
            this.init();
        }
    }

    startGame() {
        if (!this.gameStarted) {
            this.input.pauseBtn.classList.remove('active');
            this.input.pauseBtn.style.display = 'block'; // Show button
            this.gameStarted = true;
            this.input.playBtn.style.display = 'none'; // Hide button
        }
    }

    pauseGame() {
        if (this.gameStarted) {
            this.gameStarted = false;
            this.input.pauseBtn.classList.add('active');
            setTimeout(() => {
                this.input.pauseBtn.style.display = 'none';
                this.input.pauseBtn.classList.remove('active');
                this.input.playBtn.style.display = 'block';
            }, 350);
        }
    }
}
