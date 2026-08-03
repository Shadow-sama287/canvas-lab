import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
import { color3 } from './utils/colorArrays.js';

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

class Rectangle {
    constructor(x, y, width, height, color) {
        this.x = x;
        this.y = y;
        // this.dx = -2;
        // this.dy = 2;
        this.velocity = {
            x: randomIntFromRange(-0.5, 0.5) + 0.2,
            y: randomIntFromRange(-0.5, 0.5) + 0.2
        }
        this.width = width;
        this.height = height;
        this.mass = 1;
        this.color = color;
        this.originalColor = color; // Store original color to restore when not colliding
        this.isColliding = false;


        this.draw = () => {
            c.beginPath();
            c.rect(this.x, this.y, this.width, this.height);
            c.fillStyle = this.color;
            c.fill();
            c.closePath();

            // Draw heading vector (velocity direction line)
            const centerX = this.x + this.width / 2;
            const centerY = this.y + this.height / 2;
            const scale = 40;

            c.strokeStyle = 'black';
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(centerX, centerY);
            c.lineTo(centerX + this.velocity.x * scale, centerY + this.velocity.y * scale);
            c.stroke();
            c.closePath();
        }

        this.update = (rectanglesArray) => {
            // Bounce off canvas walls
            if (this.x + this.width > canvas.width || this.x < 0) {
                this.velocity.x = -this.velocity.x;
            }
            if (this.y + this.height > canvas.height || this.y < 0) {
                this.velocity.y = -this.velocity.y;
            }

            // Update position based on velocity
            this.x += this.velocity.x;
            this.y += this.velocity.y;

            // Reset collision state at start of frame
            this.isColliding = false;

            // Check collisions with all other objects and resolve them
            for (let i = 0; i < rectanglesArray.length; i++) {
                if (this === rectanglesArray[i]) continue; // Don't collide with self

                if (rectIntersect(this.x, this.y, this.width, this.height, rectanglesArray[i].x, rectanglesArray[i].y, rectanglesArray[i].width, rectanglesArray[i].height)) {
                    this.isColliding = true;
                    rectanglesArray[i].isColliding = true;
                    resolveCollision(this, rectanglesArray[i]);
                }
            }

            if (this.isColliding == true) {
                this.color = '#7cfff5'
            } else {
                this.color = this.originalColor;
            }

            this.draw();
        }
    }
}

function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
    if (x2 > w1 + x1 || x1 > w2 + x2 || y2 > h1 + y1 || y1 > h2 + y2) {
        return false;
    }
    return true;
}

function resolveCollision(object1, object2) {
    // Step 1: Calculate overlap distances to determine collision direction
    const overlapX = Math.min(
        (object1.x + object1.width) - object2.x,
        (object2.x + object2.width) - object1.x
    );

    const overlapY = Math.min(
        (object1.y + object1.height) - object2.y,
        (object2.y + object2.height) - object1.y
    );

    // Step 2: Determine collision normal (perpendicular to collision surface)
    // The normal points in the direction of the smallest overlap
    let normalX = 0, normalY = 0;

    if (overlapX < overlapY) {
        // HORIZONTAL collision - normal is along X axis
        normalX = object1.x < object2.x ? -1 : 1;  // Point away from collision
    } else {
        // VERTICAL collision - normal is along Y axis
        normalY = object1.y < object2.y ? -1 : 1;  // Point away from collision
    }

    // Step 3: Calculate relative velocity (how fast object1 is moving toward object2)
    const relativeVelocityX = object1.velocity.x - object2.velocity.x;
    const relativeVelocityY = object1.velocity.y - object2.velocity.y;

    // Step 4: Dot product: relative velocity along the collision normal
    // This tells us if objects are moving TOWARD each other (negative) or AWAY (positive)
    const velocityAlongNormal = relativeVelocityX * normalX + relativeVelocityY * normalY;

    // Only resolve if objects are moving toward each other
    if (velocityAlongNormal >= 0) {
        return;  // Objects are separating, no collision response needed
    }

    // Step 5: Use conservation of momentum for elastic collision
    // Since both objects have equal mass (mass = 1), they simply exchange velocities along the normal
    const restitution = 1; // Perfectly elastic (1 = full bounce, 0 = no bounce)

    // Calculate impulse (force magnitude)
    const impulse = -(1 + restitution) * velocityAlongNormal / (1 / object1.mass + 1 / object2.mass);

    // Step 6: Apply impulse to both objects along the normal
    object1.velocity.x += impulse * normalX / object1.mass;
    object1.velocity.y += impulse * normalY / object1.mass;
    object2.velocity.x -= impulse * normalX / object2.mass;
    object2.velocity.y -= impulse * normalY / object2.mass;

    // Step 7: Separate objects to prevent overlap (prevents tunneling through each other)
    const overlap = (overlapX < overlapY ? overlapX : overlapY);
    const separationX = normalX * overlap / 2;
    const separationY = normalY * overlap / 2;

    object1.x += separationX;
    object1.y += separationY;
    object2.x -= separationX;
    object2.y -= separationY;
}


var rectArray;
function init() {
    rectArray = [];
    for (let i = 0; i < 10; i++) {
        var width = 80;
        var height = 80;
        var x = randomIntFromRange(0, canvas.width - width);
        var y = randomIntFromRange(0, canvas.height - height);

        if (i !== 0) {
            for (let j = 0; j < rectArray.length; j++) {
                if (rectIntersect(x, y, width, height, rectArray[j].x, rectArray[j].y, rectArray[j].width, rectArray[j].height)) {
                    var x = randomIntFromRange(0, canvas.width - width);
                    var y = randomIntFromRange(0, canvas.height - height);
                    j = -1;
                }
            }
        }
        rectArray.push(new Rectangle(x, y, width, height, randomColor(color3)));
    }
}

function animate() {
    requestAnimationFrame(animate);
    c.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < rectArray.length; i++) {
        rectArray[i].update(rectArray);
    }

    c.fillText('dattebayo', mouse.x, mouse.y)
    //call the object.update() method
}

init();
animate();