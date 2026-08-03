import { color1, color5 } from '../../../canvas-template/src/utils/colorArrays.js';
import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
// import { color1 } from './utils/colorArrays.js';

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

addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
})

// Constants
const gravity = 1;
const friction = 0.96;

class Circle {
    constructor(x, y, dx, dy, radius, color) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.radius = radius;
        this.color = color;
    }

    draw() {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.fillStyle = this.color;
        c.fill();
        c.closePath();
    }

    update() {

        if (this.y + this.radius > canvas.height) {
            this.y = canvas.height - this.radius;
            this.dy = - this.dy * friction;
        } else {
            this.dy += gravity;
        }

        if (this.x + this.radius > canvas.width) {
            this.x = canvas.width - this.radius;
            this.dx = - this.dx * 0.6;
        } else if (this.x - this.radius < 5) {
            this.x = 5 + this.radius;
            this.dx = - this.dx * 0.6;
        }
        //Start here
        this.y += this.dy;
        this.x += this.dx;
        this.draw();
    }
}

addEventListener('mousedown', () => {
    var radius = 30
    var dx = randomIntFromRange(-50, 50);
    var dy = randomIntFromRange(4, 5);
    ballsArray.push(new Circle(mouse.x, mouse.y, dx, dy, radius, randomColor(color5)));
})

var ballsArray;
function init() {
    ballsArray = [];
    for (let i = 0; i <= 10; i++) {
        var x = randomIntFromRange(radius, canvas.width - radius);
        var y = randomIntFromRange(radius, canvas.height - radius);
        var radius = 30
        var dx = randomIntFromRange(-5, 5);
        var dy = randomIntFromRange(4, 5);
        ballsArray.push(new Circle(x, y, dx, dy, radius, randomColor(color1)));
    }
}

function animate() {
    requestAnimationFrame(animate);
    c.clearRect(0, 0, canvas.width, canvas.height);

    c.fillText('dattebayo', mouse.x, mouse.y)

    for (let i = 0; i < ballsArray.length; i++) {
        ballsArray[i].update();
    }

    //call the object.update() method
}

init();
animate();