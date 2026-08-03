import { noise } from '@chriscourses/perlin-noise'
import { Pane } from 'tweakpane';
// import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
// import { color3 } from './utils/colorArrays.js';

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

const pane = new Pane();

const params = {
    isErasable: true,
}

pane.addBinding(params, 'isErasable');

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

class Circle {
    constructor(x, y, radius, color, offset) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.offset = offset;
        this.alpha = Math.random() * 0.5 + 0.4;
        this.alphaDelta = (Math.random() * 0.02 + 0.01) * (Math.random() < 0.5 ? 1 : -1);

        this.draw = () => {
            c.save();
            c.globalAlpha = this.alpha;
            c.beginPath();
            c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            c.fillStyle = this.color;
            c.fill();
            c.closePath();
            c.restore();
        }

        this.update = () => {
            this.alpha += this.alphaDelta;
            if (this.alpha >= 1) {
                this.alpha = 1;
                this.alphaDelta *= -1;
            } else if (this.alpha <= 0.2) {
                this.alpha = 0.2;
                this.alphaDelta *= -1;
            }

            this.draw();
        }
    }
}

let circles;
function init() {
    circles = [];

    for (let i = 0; i < 500; i++) {
        const hue = Math.random() * 15 + 53;
        const color = `hsl(${hue}, 100%, 65%)`;
        circles.push(new Circle(canvas.width / 2, canvas.height / 2, 3 + Math.random() * 3, color, i));
    }
}

let time = 0;
function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = 'rgba(0,0,62,0.8)'
    if (params.isErasable) {
        c.fillRect(0, 0, canvas.width, canvas.height);
    }


    circles.forEach(circle => {
        circle.update();
        circle.x = noise(time + circle.offset + 20) * canvas.width;
        circle.y = noise(time + circle.offset) * canvas.height;
    });

    time += 0.005;

    c.fillText('dattebayo', mouse.x, mouse.y)
    //call the object.update() method
}

init();
animate();