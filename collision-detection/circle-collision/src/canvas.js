import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
import { color1, color3 } from './utils/colorArrays.js';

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
    // x: canvas.width / 2,
    // y: canvas.height / 2
    x: 2,
    y: 2
}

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
    }

    draw() {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.fillStyle = this.color;
        c.fill();
        c.strokeStyle = 'black';
        c.stroke();
        c.closePath();
    }

    update() {
        //Start here
        circle2 = new Circle(mouse.x, mouse.y, 30, color1[0]);


        if (distance(circle1.x, circle1.y, circle2.x, circle2.y) < (circle1.radius + circle2.radius)) {
            circle1.color = "black"
            circle2.color = "white"
        } else {
            circle1.color = color1[1];
        }

        this.draw();
    }
}

var circle1, circle2;

function init() {
    circle1 = new Circle(canvas.width / 2, canvas.height / 2, 70, randomColor(color1));
    circle2 = new Circle(mouse.x, mouse.y, 30, randomColor(color1));
}

function animate() {
    requestAnimationFrame(animate);
    c.clearRect(0, 0, canvas.width, canvas.height);


    // c.fillStyle = randomColor(color3);
    // c.fillText('dattebayo', mouse.x, mouse.y)
    //call the object.update() method
    circle1.update();
    circle2.update();
}

init();
animate();