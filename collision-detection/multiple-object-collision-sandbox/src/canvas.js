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
    x: canvas.width / 2,
    y: canvas.height / 2
}

addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
})

class Circle {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.velocity = {
            x: randomIntFromRange(-0.5, 0.5),
            y: randomIntFromRange(-0.5, 0.5)
        }
        this.radius = radius;
        this.mass = 1;
        this.color = color;
        this.opacity = 0.2;


        this.draw = () => {
            c.beginPath();
            c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            c.save();
            c.globalAlpha = this.opacity;
            c.fillStyle = this.color;
            c.fill();
            c.restore();
            c.strokeStyle = color;
            c.stroke();
            c.closePath();
        }

        this.update = (particles) => {
            //Start here
            if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
                this.velocity.x = - this.velocity.x;
            }
            if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
                this.velocity.y = - this.velocity.y;
            }

            this.x += this.velocity.x;
            this.y += this.velocity.y;

            this.draw();

            for (let i = 0; i < particles.length; i++) {
                if (this === particles[i]) continue;
                if (distance(this.x, this.y, particles[i].x, particles[i].y) - this.radius * 2 < 0) {
                    console.log("particles collided");
                    resolveCollision(this, particles[i]);
                }
            }

            if (distance(mouse.x, mouse.y, this.x, this.y) < 60 && this.opacity <= 1) {
                this.opacity += 0.085;
            } else if (this.opacity > 0) {
                this.opacity -= 0.09;
                this.opacity = Math.max(0, this.opacity);
            }
        }
    }
}

function rotate(velocity, angle) {
    const rotatedVelocities = {
        x: velocity.x * Math.cos(angle) - velocity.y * Math.sin(angle),
        y: velocity.x * Math.sin(angle) + velocity.y * Math.cos(angle)
    }
    return rotatedVelocities;
}

function resolveCollision(theParticle, otherParticle) {
    const xVelocityDiff = theParticle.velocity.x - otherParticle.velocity.x;
    const yVelocityDiff = theParticle.velocity.y - otherParticle.velocity.y;

    const xDist = otherParticle.x - theParticle.x;
    const yDist = otherParticle.y - theParticle.y;

    // Prevent accidental overlap handling when particles are moving apart
    if (xVelocityDiff * xDist + yVelocityDiff * yDist >= 0) {
        const angle = -Math.atan2(otherParticle.y - theParticle.y, otherParticle.x - theParticle.x);

        const m1 = theParticle.mass;
        const m2 = otherParticle.mass;

        // Rotate velocities to collision axis
        const u1 = rotate(theParticle.velocity, angle);
        const u2 = rotate(otherParticle.velocity, angle);

        // 1D elastic collision equations along x (collision) axis
        const v1 = {
            x: (u1.x * (m1 - m2) + 2 * m2 * u2.x) / (m1 + m2),
            y: u1.y
        };
        const v2 = {
            x: (u2.x * (m2 - m1) + 2 * m1 * u1.x) / (m1 + m2),
            y: u2.y
        };

        // Rotate velocities back to original axis
        const v1Final = rotate(v1, -angle);
        const v2Final = rotate(v2, -angle);

        theParticle.velocity.x = v1Final.x;
        theParticle.velocity.y = v1Final.y;
        otherParticle.velocity.x = v2Final.x;
        otherParticle.velocity.y = v2Final.y;
    }
}

var radius = 5;
var circleArray;
function init() {
    circleArray = [];
    for (let i = 0; i < 2500; i++) {
        var x = randomIntFromRange(radius, canvas.width - radius);
        var y = randomIntFromRange(radius, canvas.height - radius);

        if (i != 0) {
            for (let j = 0; j < circleArray.length; j++) {
                if (distance(x, y, circleArray[j].x, circleArray[j].y) - radius * 2 < 0) {
                    x = randomIntFromRange(radius, canvas.width - radius);
                    y = randomIntFromRange(radius, canvas.height - radius);

                    j = -1;
                }
            }
        }

        circleArray.push(new Circle(x, y, radius, randomColor(color3)));
    }

}

function animate() {
    requestAnimationFrame(animate);
    c.clearRect(0, 0, canvas.width, canvas.height);

    //call the object.update() method
    for (let i = 0; i < circleArray.length; i++) {
        circleArray[i].update(circleArray);
    }

    c.fillText('dattebayo', mouse.x, mouse.y)
}

init();
animate();