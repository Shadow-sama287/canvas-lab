import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
import { color10 } from './utils/colorArrays.js';

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = innerWidth;
canvas.height = innerHeight;

addEventListener('resize', () => {
    canvas.width = innerWidth
    canvas.height = innerHeight

    init()
})

let isMousePressed = false;

addEventListener('mousedown', (event) => {
    if (event.button === 0) { //left click
        isMousePressed = true;
    }
})

addEventListener('mouseup', (event) => {
    if (event.button === 0) { //left click
        isMousePressed = false;
    }
})

let orbitCenter = {
    x: canvas.width / 2,
    y: canvas.height / 2
}

var mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2
}

addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
})

class Particle {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.distanceFromCenter = { x: randomIntFromRange(100, 150), y: 200 };
        this.radians = Math.random() * Math.PI * 2;
        this.velocity = 0.05;
        this.randomVelocity = {
            x: (Math.random() - 0.5) * 4,
            y: (Math.random() - 0.5) * 4
        };
        this.orbitCenter = { x: mouse.x, y: mouse.y }; // Start at mouse position
        this.targetX = this.x; // Target position for smooth transitions
        this.targetY = this.y;

        this.update = () => {
            const lastPoint = { x: this.x, y: this.y };

            if (isMousePressed) {
                // Smooth orbit center towards mouse
                this.orbitCenter.x += (mouse.x - this.orbitCenter.x) * 0.02;
                this.orbitCenter.y += (mouse.y - this.orbitCenter.y) * 0.02;

                // Calculate target orbital position
                const targetX = this.orbitCenter.x + Math.cos(this.radians) * this.distanceFromCenter.x;
                const targetY = this.orbitCenter.y + Math.sin(this.radians) * this.distanceFromCenter.y;

                // Smooth particle position towards target
                this.x += (targetX - this.x) * 0.05;
                this.y += (targetY - this.y) * 0.05;

                // Update radians for next frame
                this.radians += this.velocity;
            } else {
                // Random movement
                this.x += this.randomVelocity.x;
                this.y += this.randomVelocity.y;

                // Bounce off walls
                if (this.x - this.radius <= 0 || this.x + this.radius >= canvas.width) {
                    this.randomVelocity.x = -this.randomVelocity.x;
                }
                if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
                    this.randomVelocity.y = -this.randomVelocity.y;
                }
            }

            this.draw(lastPoint);
        }

        this.draw = (lastPoint) => {
            c.beginPath();
            c.strokeStyle = this.color;
            c.lineWidth = this.radius;
            c.moveTo(lastPoint.x, lastPoint.y);
            c.lineTo(this.x, this.y);
            c.stroke();
            c.closePath();
        }
    }
}

let particles;
function init() {
    particles = [];

    for (let i = 0; i < 250; i++) {
        let randomRadius = randomIntFromRange(1, 7)
        particles.push(new Particle(canvas.width / 2, canvas.height / 2, randomRadius, randomColor(color10)));
    }
}

function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = 'rgba(255,255,255, 0.065)';
    c.fillRect(0, 0, canvas.width, canvas.height);


    particles.forEach(particle => {
        particle.update();
    });

    // c.fillText('dattebayo', mouse.x, mouse.y);
    //call the object.update() method
}

init();
animate();