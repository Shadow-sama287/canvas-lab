// import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
// import { color3 } from './utils/colorArrays.js';
import gsap from 'gsap';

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

let angle = 0;
addEventListener('mousemove', (event) => {
    gsap.to(mouse, {
        x: event.clientX - canvas.width / 2,
        y: event.clientY - canvas.height / 2,
        duration: 2,
        onUpdate: () => {
            angle = Math.atan2(mouse.y, mouse.x);
        }
    })
})

var center = {
    x: canvas.width / 2,
    y: canvas.height / 2
}

class Circle {
    constructor(x, y, radius, color, distanceFromCenter) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.distanceFromCenter = distanceFromCenter;


        this.draw = () => {
            c.beginPath();
            c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            c.fillStyle = this.color;
            c.fill();
            c.closePath();
        }

        this.update = () => {
            this.x = center.x + this.distanceFromCenter * Math.cos(angle);
            this.y = center.y + this.distanceFromCenter * Math.sin(angle);

            this.draw();
        }
    }
}

let particles;
function init() {
    particles = [];
    for (let i = 0; i < 350; i++) {
        const x = center.x + i * Math.cos(Math.PI);
        const y = center.y + i * Math.sin(-Math.PI);
        particles.push(new Circle(x, y, 5, 'blue', i));
    }
}

function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = 'rgba(0,0,0,0.1)'
    c.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
    });

    c.fillText('dattebayo', mouse.x + canvas.width / 2, mouse.y + canvas.height / 2)
    //call the object.update() method
}

init();
animate();