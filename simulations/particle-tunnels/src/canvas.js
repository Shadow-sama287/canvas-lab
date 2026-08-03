const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');
const dpr = window.devicePixelRatio || 1;
let particles = [];
const particlesCount = 60;
const colors = ['#72f7ff', '#ffd56f', '#a177ff', '#94ffb8', '#ff6eff'];
let backgroundGradient;

function resizeCanvas() {
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    createBackground();
}

function createBackground() {
    backgroundGradient = c.createRadialGradient(
        innerWidth * 0.5,
        innerHeight * 0.5,
        innerWidth * 0.05,
        innerWidth * 0.5,
        innerHeight * 0.5,
        Math.max(innerWidth, innerHeight) * 0.65
    );
    backgroundGradient.addColorStop(0, '#050814');
    backgroundGradient.addColorStop(0.6, '#070c1e');
    backgroundGradient.addColorStop(1, '#02040b');
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const mouse = {
    x: innerWidth / 2,
    y: innerHeight / 2
};

window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

class Circle {
    constructor(x, y, radius, color, velocity) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.velocity = velocity;
        this.life = 100 + Math.random() * 50;
        this.ttl = this.life;
        this.alpha = 1;
    }

    draw() {
        c.save();
        c.globalAlpha = Math.max(this.ttl / this.life, 0) * 0.95;
        c.shadowColor = this.color;
        c.shadowBlur = 18;
        c.fillStyle = this.color;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.fill();
        c.closePath();
        c.restore();
    }

    update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.velocity.x *= 0.998;
        this.velocity.y *= 0.998;
        this.ttl -= 1;
        this.draw();
    }
}

function randomRange(min, max) {
    return Math.random() * (max - min) + min;
}

function init() {
    particles = [];
    for (let i = 0; i < particlesCount; i++) {
        const radian = (Math.PI * 2) / particlesCount;
        const x = innerWidth / 2;
        const y = innerHeight / 2;
        const speed = randomRange(2.2, 4.5);
        particles.push(
            new Circle(
                x,
                y,
                randomRange(2, 4),
                colors[Math.floor(Math.random() * colors.length)],
                {
                    x: Math.cos(radian * i) * speed,
                    y: Math.sin(radian * i) * speed
                }
            )
        );
    }
}

function spawnRing(x, y) {
    for (let i = 0; i < particlesCount; i++) {
        const radian = (Math.PI * 2) / particlesCount;
        const speed = randomRange(2.5, 5.5);
        const angle = radian * i + randomRange(-0.08, 0.08);
        particles.push(
            new Circle(
                x,
                y,
                randomRange(1.8, 3.6),
                colors[Math.floor(Math.random() * colors.length)],
                {
                    x: Math.cos(angle) * speed,
                    y: Math.sin(angle) * speed
                }
            )
        );
    }
}

function generateRing() {
    spawnRing(mouse.x, mouse.y);
    setTimeout(generateRing, 220);
}

function animate() {
    requestAnimationFrame(animate);
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = 'rgba(3, 8, 19, 0.16)';
    c.fillRect(0, 0, innerWidth, innerHeight);

    c.fillStyle = backgroundGradient;
    c.globalCompositeOperation = 'destination-over';
    c.fillRect(0, 0, innerWidth, innerHeight);
    c.globalCompositeOperation = 'lighter';

    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        if (particle.ttl <= 0) {
            particles.splice(i, 1);
        } else {
            particle.update();
        }
    }

    c.globalCompositeOperation = 'source-over';
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.font = '600 18px Inter, system-ui, sans-serif';
    c.fillText('particle tunnel', mouse.x + 18, mouse.y + 24);
}

init();
animate();
generateRing();