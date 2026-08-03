import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
// import { color3 } from './utils/colorArrays.js';

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = innerWidth;
canvas.height = innerHeight;

addEventListener('resize', () => {
    canvas.width = innerWidth
    canvas.height = innerHeight

    init()
})

var mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2
}

let mouseDown = false;
addEventListener('mousedown', () => {
    mouseDown = true;
})
addEventListener('mouseup', () => {
    mouseDown = false;
})

const celestialColors = [
    '#FFFFFF',    // Pure white
    '#00FFFF',    // Bright cyan
    // '#FF00FF',    // Bright magenta
    '#FFFF00',    // Bright yellow
    // '#FF6600',    // Bright orange
    '#00FF88'     // Bright mint green
];

addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
})

class Circle {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;


        this.draw = () => {
            c.beginPath();
            c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            c.shadowColor = this.color;
            c.shadowBlur = 10;
            c.fillStyle = this.color;
            c.fill();
            c.closePath();
        }

        this.update = () => {
            //Start here

            this.draw();
        }
    }
}

let particles;
function init() {
    particles = [];
    for (let i = 0; i < 300; i++) {
        const fakingCanvasWidth = canvas.width + 100;
        const fakingCanvasHeight = canvas.height + 600;
        const x = Math.random() * fakingCanvasWidth - fakingCanvasWidth / 2;
        const y = Math.random() * fakingCanvasHeight - fakingCanvasHeight / 2;
        const randomRadii = Math.random() * 2 + 1;
        particles.push(new Circle(x, y, randomRadii, randomColor(celestialColors)));
    }
}

let incrementalRadians = 0;
let speedOfRotation = 0.001;
let alpha = 0.8;
function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = `rgba(0, 0, 0, ${alpha})`
    c.fillRect(0, 0, canvas.width, canvas.height);



    c.save();
    c.translate(canvas.width / 2, canvas.height / 2);
    c.rotate(incrementalRadians);
    particles.forEach(particle => {
        particle.update();
    });
    c.restore();

    if (mouseDown && alpha > 0.05) {
        console.log(mouseDown);
        alpha -= 0.005;
        if (speedOfRotation < 0.01) {
            speedOfRotation += 0.0001
        }
    } else if (!mouseDown && alpha < 0.8) {
        console.log(mouseDown);
        alpha += 0.005;
        if (speedOfRotation > 0.001) {
            speedOfRotation -= 0.0001
        }
    }

    incrementalRadians += speedOfRotation;
    // c.fillText('dattebayo', mouse.x, mouse.y)
    //call the object.update() method
}

init();
animate();