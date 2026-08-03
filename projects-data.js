/**
 * Canvas Showcase Projects Registry
 * Managed & Expandable Data Structure with Real Build-Log Stories and LaTeX Formulas
 */

const PROJECTS_DATA = [
    {
        id: "neural-particles",
        title: "Neural Particles Canvas",
        category: "simulations",
        featured: true,
        githubUrl: "https://github.com/Shadow-sama287/neural-particles-canvas",
        liveUrl: "https://shadow-sama287.github.io/neural-particles-canvas/",
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Canvas 2D", "Vector Math", "Constellation Web", "Interactive"],
        status: "Deployed",
        shortDesc: "A network graph of dynamic nodes connecting distance-based neural strands on mouse interaction.",
        narrative: {
            story: `I wanted to create an interactive constellation web where floating nodes connect with subtle synaptic lines whenever they drift close to each other. The goal was to make it feel like a living neural network that gently pulls toward the cursor without turning into an uncontrollable cluster of chaotic lines.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Calculating canvas particle density</h5>
        <p>I started by initializing particles dynamically based on the window size so the screen wouldn't get oversaturated on large displays or sparse on small ones.</p>
        <pre><code>const count = Math.max(Math.floor((canvas.width * canvas.height) / 18000), 120);
for (let i = 0; i &lt; count; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * (config.particleSizeMax - config.particleSizeMin) + config.particleSizeMin,
        opacity: Math.random() * 0.5 + 0.1
    });
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Adding mouse attraction and particle repulsion</h5>
        <p>Pure velocity drift felt too static, so I added a mouse pull force alongside a micro-repulsion field between nearby particles to keep them evenly spaced.</p>
        <pre><code>const dx = mouse.x - p.x;
const dy = mouse.y - p.y;
const distance = Math.sqrt(dx * dx + dy * dy);

if (distance &lt; config.mouseInfluenceDistance && distance &gt; 0) {
    p.vx += (dx / distance) * config.mouseAttraction;
    p.vy += (dy / distance) * config.mouseAttraction;
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Drawing distance-fading connection lines</h5>
        <p>Next, I looped through particle pairs and calculated their distance to draw connection lines that smoothly fade out as particles move apart.</p>
        <pre><code>if (distance &lt; config.connectionDistance) {
    const opacity = (1 - distance / config.connectionDistance) * config.lineOpacity;
    c.beginPath();
    c.moveTo(p1.x, p1.y);
    c.lineTo(p2.x, p2.y);
    c.strokeStyle = config.particleColor + ',' + opacity + ')';
    c.lineWidth = 0.5;
    c.stroke();
}</code></pre>
    </div>
</div>

The moment I moved my cursor across the screen, the floating particles pulled toward the mouse while pushing off each other, forming a glowing, breathing constellation web that felt like an active neural network.`,
            keyLearnings: [
                "Efficient distance formula check across node pairs without lagging requestAnimationFrame.",
                "Dynamic opacity scaling for connecting lines based on normalized proximity (1 - distance / maxDistance).",
                "Mouse attraction and inter-particle repulsion fields to prevent node clustering."
            ],
            mathPhysics: `d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \\quad \\alpha = \\alpha_{\\text{line}} \\cdot \\left(1 - \\frac{d}{d_{\\text{max}}}\\right)`,
            codeSnippet: `// Distance-fading synapse lines
for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < config.connectionDistance) {
            const opacity = (1 - distance / config.connectionDistance) * config.lineOpacity;
            c.strokeStyle = 'rgba(255, 0, 127,' + opacity + ')';
            c.lineWidth = 0.5;
            c.beginPath();
            c.moveTo(particles[i].x, particles[i].y);
            c.lineTo(particles[j].x, particles[j].y);
            c.stroke();
        }
    }
}`
        },
        runnerType: "iframe",
        iframeUrl: "https://shadow-sama287.github.io/neural-particles-canvas/",
        tweakParams: {
            particleCount: { min: 30, max: 150, step: 5, default: 80, label: "Node Count" },
            maxDistance: { min: 50, max: 200, step: 10, default: 110, label: "Synapse Range" },
            speed: { min: 0.2, max: 3.0, step: 0.1, default: 1.0, label: "Node Velocity" },
            lineOpacity: { min: 0.1, max: 1.0, step: 0.1, default: 0.6, label: "Synapse Brightness" }
        },
        nativeScript: function(canvas, ctx, params) {
            let width = canvas.width;
            let height = canvas.height;
            let mouse = { x: -1000, y: -1000 };
            
            function onMouseMove(e) {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            }
            canvas.addEventListener('mousemove', onMouseMove);

            class Particle {
                constructor() {
                    this.x = Math.random() * width;
                    this.y = Math.random() * height;
                    this.vx = (Math.random() - 0.5) * params.speed;
                    this.vy = (Math.random() - 0.5) * params.speed;
                    this.radius = Math.random() * 2 + 1.5;
                }
                update() {
                    this.x += this.vx * (params.speed / 1.0);
                    this.y += this.vy * (params.speed / 1.0);

                    if (this.x < 0 || this.x > width) this.vx *= -1;
                    if (this.y < 0 || this.y > height) this.vy *= -1;

                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 100) {
                        this.x -= (dx / dist) * 2;
                        this.y -= (dy / dist) * 2;
                    }
                }
                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    ctx.fillStyle = '#38bdf8';
                    ctx.fill();
                }
            }

            let particles = [];
            function initParticles() {
                particles = [];
                for (let i = 0; i < params.particleCount; i++) {
                    particles.push(new Particle());
                }
            }
            initParticles();

            let animId;
            function loop() {
                ctx.clearRect(0, 0, width, height);

                while (particles.length < params.particleCount) particles.push(new Particle());
                while (particles.length > params.particleCount) particles.pop();

                for (let p of particles) {
                    p.update();
                    p.draw();
                }

                const maxDist = params.maxDistance;
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;
                        const dist = Math.hypot(dx, dy);

                        if (dist < maxDist) {
                            const alpha = (1 - (dist / maxDist)) * params.lineOpacity;
                            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.stroke();
                        }
                    }
                }
                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    canvas.removeEventListener('mousemove', onMouseMove);
                },
                reinit: initParticles
            };
        }
    },
    {
        id: "fireflies-perlin",
        title: "Fireflies Simulation (Perlin Noise)",
        category: "simulations",
        featured: true,
        githubUrl: "https://github.com/Shadow-sama287/fireflies-perlinNoise",
        liveUrl: "https://shadow-sama287.github.io/fireflies-perlinNoise/",
        dockerCommand: "docker run -d -p 8080:80 --name firework-simulation karan287/firework-sim:v1",
        dockerHubUrl: "https://hub.docker.com/repository/docker/karan287/firework-sim/general",
        tags: ["Perlin Noise", "Docker", "Bioluminescence", "Canvas FX"],
        status: "Docker & Live",
        shortDesc: "Floating bioluminescent fireflies driven by Perlin noise algorithms, packaged in Docker.",
        narrative: {
            story: `I wanted to create glowing fireflies drifting through a dark forest night. Standard random numbers make particles jitter erratically, so I hooked up 2D Perlin noise to give each firefly smooth, continuous motion while pulsing their opacity.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Creating glowing fireflies with alpha pulsing</h5>
        <p>I built a Circle class where each particle randomly increases and decreases its opacity to simulate bioluminescent glowing.</p>
        <pre><code>this.alpha += this.alphaDelta;
if (this.alpha &gt;= 1) {
    this.alpha = 1;
    this.alphaDelta *= -1;
} else if (this.alpha &lt;= 0.2) {
    this.alpha = 0.2;
    this.alphaDelta *= -1;
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Mapping Perlin Noise coordinates</h5>
        <p>Instead of manual velocity vectors, I evaluated 2D Perlin noise over time to calculate smooth X and Y positions across the canvas.</p>
        <pre><code>circles.forEach(circle =&gt; {
    circle.update();
    circle.x = noise(time + circle.offset + 20) * canvas.width;
    circle.y = noise(time + circle.offset) * canvas.height;
});
time += 0.005;</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Adding trail clearing & Tweakpane control</h5>
        <p>I added a semi-transparent dark fill on each frame to leave soft light trails behind moving fireflies.</p>
        <pre><code>c.fillStyle = 'rgba(0,0,62,0.8)';
if (params.isErasable) {
    c.fillRect(0, 0, canvas.width, canvas.height);
}</code></pre>
    </div>
</div>

Instead of harsh random jitter, 500 yellow-green light points began floating gracefully in organic curves across a deep navy background, glowing and dimming like a field of real fireflies at dusk.`,
            keyLearnings: [
                "Using Perlin noise for organic, non-linear spatial particle trajectories.",
                "Simulating bioluminescence with smooth alpha cycling boundaries (0.2 to 1.0).",
                "Containerizing static canvas apps into lightweight Nginx Docker images."
            ],
            mathPhysics: `x(t) = \\text{Noise}(t + \\text{offset} + 20) \\cdot W, \\quad y(t) = \\text{Noise}(t + \\text{offset}) \\cdot H`,
            codeSnippet: `// Perlin Noise spatial mapping loop
circles.forEach(circle => {
    circle.update();
    circle.x = noise(time + circle.offset + 20) * canvas.width;
    circle.y = noise(time + circle.offset) * canvas.height;
});
time += 0.005;`
        },
        runnerType: "iframe",
        iframeUrl: "https://shadow-sama287.github.io/fireflies-perlinNoise/",
        tweakParams: {
            fireflyCount: { min: 10, max: 100, step: 5, default: 40, label: "Firefly Count" },
            glowRadius: { min: 2, max: 15, step: 1, default: 6, label: "Glow Radius" },
            driftSpeed: { min: 0.2, max: 2.5, step: 0.1, default: 0.8, label: "Drift Speed" },
            pulseRate: { min: 0.01, max: 0.1, step: 0.01, default: 0.03, label: "Pulse Rate" }
        },
        nativeScript: function(canvas, ctx, params) {
            let width = canvas.width;
            let height = canvas.height;

            class Firefly {
                constructor() {
                    this.x = Math.random() * width;
                    this.y = Math.random() * height;
                    this.radius = Math.random() * params.glowRadius + 3;
                    this.angle = Math.random() * Math.PI * 2;
                    this.alpha = Math.random();
                    this.alphaSpeed = (Math.random() - 0.5) * params.pulseRate;
                }
                update() {
                    this.angle += (Math.random() - 0.5) * 0.2;
                    this.x += Math.cos(this.angle) * params.driftSpeed;
                    this.y += Math.sin(this.angle) * params.driftSpeed;

                    if (this.x < 0) this.x = width;
                    if (this.x > width) this.x = 0;
                    if (this.y < 0) this.y = height;
                    if (this.y > height) this.y = 0;

                    this.alpha += this.alphaSpeed;
                    if (this.alpha > 1 || this.alpha < 0.2) this.alphaSpeed *= -1;
                }
                draw() {
                    const rad = Math.max(1, this.radius * (params.glowRadius / 6));
                    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, rad * 3);
                    grad.addColorStop(0, `rgba(250, 204, 21, ${this.alpha})`);
                    grad.addColorStop(0.5, `rgba(234, 179, 8, ${this.alpha * 0.4})`);
                    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, rad * 3, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            let fireflies = [];
            function init() {
                fireflies = [];
                for (let i = 0; i < params.fireflyCount; i++) {
                    fireflies.push(new Firefly());
                }
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = 'rgba(10, 15, 26, 0.3)';
                ctx.fillRect(0, 0, width, height);

                while (fireflies.length < params.fireflyCount) fireflies.push(new Firefly());
                while (fireflies.length > params.fireflyCount) fireflies.pop();

                for (let f of fireflies) {
                    f.update();
                    f.draw();
                }
                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => cancelAnimationFrame(animId),
                reinit: init
            };
        }
    },
    {
        id: "pong-game",
        title: "PONG Arcade Game",
        category: "games",
        featured: true,
        githubUrl: "https://github.com/Shadow-sama287/pong",
        liveUrl: "https://shadow-sama287.github.io/pong/",
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Arcade Game", "Reflective Physics", "Score Counter", "AABB Collision"],
        status: "Deployed",
        shortDesc: "Classic retro 2-player / AI Pong arcade game with ball reflection physics and score tracking.",
        narrative: {
            story: `I set out to build a fully functional Pong game that runs smoothly on both desktop screens and rotated mobile displays. Handling responsive canvas sizing and ball acceleration on every hit were the key focus points.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Responsive desktop and mobile canvas scaling</h5>
        <p>I wrote a canvas sizing function to adapt the playing field dynamically based on mobile orientation and screen dimensions.</p>
        <pre><code>function setCanvasDimensions() {
    if (innerWidth &lt;= 925) {
        canvas.width = innerHeight * 0.9;
        canvas.height = innerWidth * 0.9;
    } else {
        canvas.width = innerWidth - 400;
        canvas.height = innerHeight - 100;
    }
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Play/Pause state machine buttons</h5>
        <p>I added event listeners to toggle game state and manage score buttons smoothly.</p>
        <pre><code>playBtn.addEventListener('click', () =&gt; {
    if (!gameStarted) {
        gameStarted = true;
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'block';
    }
});</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Progressive ball hit speed multiplier</h5>
        <p>To make matches more competitive, I capped the maximum speed while applying a multiplier on every hit.</p>
        <pre><code>const HIT_MULTIPLIER = 1.05;
const MAX_SPEED = 25;</code></pre>
    </div>
</div>

The ball accelerated on every paddle volley until rallies became intense split-second tests of reaction time!`,
            keyLearnings: [
                "Continuous bounding box collision detection between fast-moving ball and paddles.",
                "Modifying ball angle based on distance from paddle center.",
                "Responsive canvas scaling for desktop vs mobile orientations."
            ],
            mathPhysics: `\\theta = \\frac{y_{\\text{ball}} - y_{\\text{paddle}}}{\\frac{1}{2} H_{\\text{paddle}}} \\cdot \\theta_{\\text{max}}, \\quad v_x = v \\cos\\theta, \\quad v_y = v \\sin\\theta`,
            codeSnippet: `// Responsive canvas sizing
function setCanvasDimensions() {
    if (innerWidth <= 925) {
        canvas.width = innerHeight * 0.9;
        canvas.height = innerWidth * 0.9;
    } else {
        canvas.width = innerWidth - 400;
        canvas.height = innerHeight - 100;
    }
}`
        },
        runnerType: "iframe",
        iframeUrl: "https://shadow-sama287.github.io/pong/",
        tweakParams: {
            ballSpeed: { min: 3, max: 12, step: 1, default: 6, label: "Ball Speed" },
            paddleHeight: { min: 40, max: 120, step: 10, default: 80, label: "Paddle Height" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let ball = { x: w / 2, y: h / 2, vx: 5, vy: 3, radius: 8 };
            let p1 = { x: 20, y: h / 2 - 40, w: 10, h: params.paddleHeight, score: 0 };
            let p2 = { x: w - 30, y: h / 2 - 40, w: 10, h: params.paddleHeight, score: 0 };

            function onMouseMove(e) {
                const rect = canvas.getBoundingClientRect();
                p1.y = (e.clientY - rect.top) - p1.h / 2;
            }
            canvas.addEventListener('mousemove', onMouseMove);

            let animId;
            function loop() {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(0, 0, w, h);

                p1.h = params.paddleHeight;
                p2.h = params.paddleHeight;

                p2.y += (ball.y - (p2.y + p2.h / 2)) * 0.08;

                ball.x += ball.vx * (params.ballSpeed / 6);
                ball.y += ball.vy * (params.ballSpeed / 6);

                if (ball.y - ball.radius < 0 || ball.y + ball.radius > h) ball.vy *= -1;

                if (ball.x - ball.radius < p1.x + p1.w && ball.y > p1.y && ball.y < p1.y + p1.h) {
                    ball.vx = Math.abs(ball.vx);
                }
                if (ball.x + ball.radius > p2.x && ball.y > p2.y && ball.y < p2.y + p2.h) {
                    ball.vx = -Math.abs(ball.vx);
                }

                if (ball.x < 0) { p2.score++; ball.x = w / 2; ball.y = h / 2; ball.vx = 4; }
                if (ball.x > w) { p1.score++; ball.x = w / 2; ball.y = h / 2; ball.vx = -4; }

                ctx.setLineDash([6, 6]);
                ctx.strokeStyle = 'rgba(255,255,255,0.2)';
                ctx.beginPath();
                ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(p1.x, p1.y, p1.w, p1.h);
                ctx.fillStyle = '#f43f5e';
                ctx.fillRect(p2.x, p2.y, p2.w, p2.h);

                ctx.beginPath();
                ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
                ctx.fillStyle = '#facc15';
                ctx.fill();

                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    canvas.removeEventListener('mousemove', onMouseMove);
                }
            };
        }
    },
    {
        id: "mario-game",
        title: "Mario-Type 2D Platformer",
        category: "games",
        githubUrl: "https://github.com/Shadow-sama287/mario-typest-game",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Platformer Engine", "Sprite Sheet", "Parallax Scroll", "Tilemap"],
        status: "GitHub Repo",
        shortDesc: "Side-scrolling 2D Mario platformer with animated player sprites, floating platforms, and parallax backgrounds.",
        narrative: {
            story: `I wanted to build a 2D side-scrolling platformer with tilemap rendering, sprite animation states, and double-jumping mechanics. Loading asset images cleanly and tying jump velocity to frame updates were the core goals.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Preloading platform tile assets</h5>
        <p>I started by instantiating Image objects for repeating ground tiles, floating platform caps, and player sprite states.</p>
        <pre><code>const tileStart = new Image();
tileStart.src = '../assets/floating-platform/Tile_97.png';
const tileMiddle = new Image();
tileMiddle.src = '../assets/floating-platform/Tile_96.png';
const tileEnd = new Image();
tileEnd.src = '../assets/floating-platform/Tile_95.png';</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Double jumping physics logic</h5>
        <p>Next, I implemented double-jumping by tracking a jump counter on the player object before applying upward velocity.</p>
        <pre><code>if (player.jumpCount &lt; player.maxJumps) {
    player.velocity.y -= 20;
    player.jumpCount++;
    if (player.jumpCount == 2) {
        player.isDoubleJumping = true;
    }
}</code></pre>
    </div>
</div>

When I pressed the jump key a second time in mid-air, the player sprite transitioned to a double-jump flip animation and landed cleanly on the floating tile platform.`,
            keyLearnings: [
                "Parallax scrolling offset calculations.",
                "AABB platform landing checks.",
                "Sprite sheet frame slicing."
            ],
            mathPhysics: `x_{\\text{layer}} = (x_{\\text{camera}} \\cdot s_{\\text{parallax}}) \\pmod{W_{\\text{layer}}}, \\quad v_y^{(t+1)} = v_y^{(t)} + g`,
            codeSnippet: `// Double jump input handler
if (player.jumpCount < player.maxJumps) {
    player.velocity.y -= 20;
    player.jumpCount++;
    if (player.jumpCount == 2) {
        player.isDoubleJumping = true;
    }
}`
        },
        runnerType: "native",
        tweakParams: {
            gravity: { min: 0.3, max: 1.5, step: 0.1, default: 0.6, label: "Gravity Force" },
            jumpForce: { min: 8, max: 20, step: 1, default: 12, label: "Jump Height" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;

            let player = { x: 50, y: h - 100, vx: 0, vy: 0, w: 30, h: 40, grounded: false };
            let platforms = [
                { x: 0, y: h - 30, w: w * 2, h: 30 },
                { x: 150, y: h - 100, w: 100, h: 15 },
                { x: 320, y: h - 170, w: 120, h: 15 },
                { x: 500, y: h - 230, w: 150, h: 15 }
            ];

            let keys = {};
            function onKeyDown(e) { keys[e.code] = true; }
            function onKeyUp(e) { keys[e.code] = false; }
            window.addEventListener('keydown', onKeyDown);
            window.addEventListener('keyup', onKeyUp);

            let animId;
            function loop() {
                ctx.fillStyle = '#0c1322';
                ctx.fillRect(0, 0, w, h);

                if (keys['ArrowRight'] || keys['KeyD']) player.vx = 4;
                else if (keys['ArrowLeft'] || keys['KeyA']) player.vx = -4;
                else player.vx = 0;

                if ((keys['ArrowUp'] || keys['KeyW'] || keys['Space']) && player.grounded) {
                    player.vy = -params.jumpForce;
                    player.grounded = false;
                }

                player.vy += params.gravity;
                player.x += player.vx;
                player.y += player.vy;

                player.grounded = false;
                for (let plat of platforms) {
                    if (player.x < plat.x + plat.w && player.x + player.w > plat.x &&
                        player.y + player.h >= plat.y && player.y + player.h <= plat.y + 15 &&
                        player.vy >= 0) {
                        player.grounded = true;
                        player.vy = 0;
                        player.y = plat.y - player.h;
                    }
                }

                if (player.x < 0) player.x = 0;
                if (player.x + player.w > w) player.x = w - player.w;

                ctx.fillStyle = '#10b981';
                for (let plat of platforms) {
                    ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
                }

                ctx.fillStyle = '#f43f5e';
                ctx.fillRect(player.x, player.y, player.w, player.h);

                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    window.removeEventListener('keydown', onKeyDown);
                    window.removeEventListener('keyup', onKeyUp);
                }
            };
        }
    },
    {
        id: "gravity-sim",
        title: "Gravity Physics & Friction Simulation",
        category: "physics",
        githubUrl: null,
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Physics Engine", "Gravity Accel", "Friction", "Interactive Spawner"],
        status: "Local Showcase",
        shortDesc: "Realistic physical gravity acceleration and energy-loss bouncing simulation.",
        narrative: {
            story: `I built this to test basic gravity acceleration and friction damping when dropping objects in canvas. The goal was to make balls bounce off the bottom border while losing kinetic energy on each impact.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Gravity acceleration and friction bounce</h5>
        <p>I updated Y velocity on every frame with gravity, reversing and dampening it with friction whenever a ball hits the bottom.</p>
        <pre><code>if (this.y + this.radius &gt; canvas.height) {
    this.y = canvas.height - this.radius;
    this.dy = -this.dy * friction;
} else {
    this.dy += gravity;
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Wall bouncing friction damping</h5>
        <p>I added side boundary checks to bounce balls back into view when they hit the left or right walls.</p>
        <pre><code>if (this.x + this.radius &gt; canvas.width) {
    this.x = canvas.width - this.radius;
    this.dx = -this.dx * 0.6;
} else if (this.x - this.radius &lt; 5) {
    this.x = 5 + this.radius;
    this.dx = -this.dx * 0.6;
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Interactive ball spawner on click</h5>
        <p>Finally, I added a mousedown event listener to spawn new bouncing balls right at the cursor position.</p>
        <pre><code>addEventListener('mousedown', () =&gt; {
    var radius = 30;
    var dx = randomIntFromRange(-50, 50);
    var dy = randomIntFromRange(4, 5);
    ballsArray.push(new Circle(mouse.x, mouse.y, dx, dy, radius, randomColor(color5)));
});</code></pre>
    </div>
</div>

Clicking the mouse launched a volley of colored balls that bounced against the bottom floor, losing height on each bounce until settling into a natural resting pile.`,
            keyLearnings: [
                "Implementing gravity acceleration (vy += gravity) on every frame.",
                "Dampening Y-velocity on floor collision (vy = -vy * friction).",
                "Spawning new balls on mouse click events with random horizontal impulses."
            ],
            mathPhysics: `v_y^{(t+1)} = v_y^{(t)} + g, \\quad \\text{if } y + r \\ge H \\implies v_y \\leftarrow -\\mu \\cdot v_y`,
            codeSnippet: `// Gravity & friction update loop
if (this.y + this.radius > canvas.height) {
    this.y = canvas.height - this.radius;
    this.dy = -this.dy * friction;
} else {
    this.dy += gravity;
}`
        },
        runnerType: "native",
        tweakParams: {
            gravity: { min: 0.2, max: 2.5, step: 0.1, default: 1.0, label: "Gravity Strength" },
            friction: { min: 0.5, max: 0.99, step: 0.02, default: 0.92, label: "Bounce Elasticity" },
            ballCount: { min: 5, max: 50, step: 5, default: 15, label: "Ball Count" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let colors = ['#f43f5e', '#38bdf8', '#a855f7', '#10b981', '#facc15'];

            class Ball {
                constructor(x, y) {
                    this.radius = Math.random() * 15 + 10;
                    this.x = x || Math.random() * (w - 60) + 30;
                    this.y = y || Math.random() * (h / 2);
                    this.vx = (Math.random() - 0.5) * 8;
                    this.vy = Math.random() * 4 + 2;
                    this.color = colors[Math.floor(Math.random() * colors.length)];
                }
                update() {
                    if (this.y + this.radius + this.vy > h) {
                        this.y = h - this.radius;
                        this.vy = -this.vy * params.friction;
                        this.vx *= params.friction;
                    } else {
                        this.vy += params.gravity;
                    }

                    if (this.x + this.radius > w || this.x - this.radius < 0) {
                        this.vx = -this.vx * params.friction;
                    }

                    this.x += this.vx;
                    this.y += this.vy;
                }
                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            let balls = [];
            function init() {
                balls = [];
                for (let i = 0; i < params.ballCount; i++) {
                    balls.push(new Ball());
                }
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(0, 0, w, h);

                while (balls.length < params.ballCount) balls.push(new Ball());
                while (balls.length > params.ballCount) balls.pop();

                for (let ball of balls) {
                    ball.update();
                    ball.draw();
                }
                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => cancelAnimationFrame(animId),
                reinit: init
            };
        }
    },
    {
        id: "circle-collision",
        title: "Elastic Circle Collision Physics",
        category: "physics",
        githubUrl: null,
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Vector Math", "1D Elastic Collision", "Trigonometry", "Physics Sandbox"],
        status: "Local Showcase",
        shortDesc: "2D circle collision detection and distance check visualizer.",
        narrative: {
            story: `I wanted to test simple distance-based collision detection between a stationary center circle and a second circle following the mouse cursor.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Defining stationary and mouse-following circles</h5>
        <p>I initialized circle1 in the center of the canvas and circle2 dynamically at mouse coordinates.</p>
        <pre><code>circle1 = new Circle(canvas.width / 2, canvas.height / 2, 70, randomColor(color1));
circle2 = new Circle(mouse.x, mouse.y, 30, randomColor(color1));</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Distance calculation & color inversion</h5>
        <p>I checked if the distance between center points was less than the sum of radii, inverting colors when overlapping.</p>
        <pre><code>if (distance(circle1.x, circle1.y, circle2.x, circle2.y) &lt; (circle1.radius + circle2.radius)) {
    circle1.color = "black";
    circle2.color = "white";
} else {
    circle1.color = color1[1];
}</code></pre>
    </div>
</div>

As soon as the mouse-driven circle touched the center circle's boundary, both circles instantly inverted colors from cyan to black and white, giving immediate visual proof of exact distance collision.`,
            keyLearnings: [
                "Distance formula collision check: distance(c1, c2) < (r1 + r2).",
                "Color feedback highlighting on collision state change.",
                "Updating mouse-bound circle coordinates dynamically in the render loop."
            ],
            mathPhysics: `d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} < (r_1 + r_2)`,
            codeSnippet: `// Distance collision check
if (distance(circle1.x, circle1.y, circle2.x, circle2.y) < (circle1.radius + circle2.radius)) {
    circle1.color = "black";
    circle2.color = "white";
}`
        },
        runnerType: "native",
        tweakParams: {
            particleCount: { min: 4, max: 30, step: 2, default: 14, label: "Circle Count" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;

            let c1 = { x: w / 2, y: h / 2, r: 60, color: '#38bdf8' };
            let c2 = { x: 0, y: 0, r: 30, color: '#f43f5e' };

            function onMouseMove(e) {
                const rect = canvas.getBoundingClientRect();
                c2.x = e.clientX - rect.left;
                c2.y = e.clientY - rect.top;
            }
            canvas.addEventListener('mousemove', onMouseMove);

            let animId;
            function loop() {
                ctx.fillStyle = '#090d16';
                ctx.fillRect(0, 0, w, h);

                const dist = Math.hypot(c2.x - c1.x, c2.y - c1.y);
                const colliding = dist < (c1.r + c2.r);

                ctx.beginPath();
                ctx.arc(c1.x, c1.y, c1.r, 0, Math.PI * 2);
                ctx.fillStyle = colliding ? '#000000' : c1.color;
                ctx.fill();
                ctx.strokeStyle = '#ffffff'; ctx.stroke();

                ctx.beginPath();
                ctx.arc(c2.x, c2.y, c2.r, 0, Math.PI * 2);
                ctx.fillStyle = colliding ? '#ffffff' : c2.color;
                ctx.fill();
                ctx.strokeStyle = '#ffffff'; ctx.stroke();

                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    canvas.removeEventListener('mousemove', onMouseMove);
                }
            };
        }
    },
    {
        id: "sine-waves",
        title: "Trigonometric Sine Wave Visualizer",
        category: "simulations",
        githubUrl: "https://github.com/Shadow-sama287/sine-waves",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Trigonometry", "Math Visualization", "Wave Motion", "Canvas HSL"],
        status: "GitHub Repo",
        shortDesc: "Dynamic mathematical wave oscillator animating sine functions with dat.GUI controls.",
        narrative: {
            story: `I wanted to visualize mathematical sine waves in canvas, using dat.GUI to tweak amplitude, wavelength, and frequency in real-time while cycling HSL stroke colors.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Drawing horizontal sine wave points</h5>
        <p>I plotted Y coordinates across the canvas width using Math.sin with wavelength and increment variables.</p>
        <pre><code>c.beginPath();
c.moveTo(0, canvas.height / 2);
for (let i = 0; i &lt; canvas.width; i++) {
    c.lineTo(i, wave.y + Math.sin(i * wave.wavelength + increment) * wave.amplitude);
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Dynamic wave frequency modulation</h5>
        <p>I added a toggleable dynamic state to modulate amplitude with a secondary sine wave term.</p>
        <pre><code>if (wave.isDynamic) {
    c.lineTo(i, wave.y + Math.sin(i * wave.wavelength + increment) * wave.amplitude * Math.sin(increment));
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Cycling HSL stroke colors</h5>
        <p>Finally, I updated strokeStyle on each frame to cycle hue values based on the wave increment counter.</p>
        <pre><code>c.strokeStyle = \`hsl(\${Math.abs(strokeColor.h * Math.sin(increment))}, \${strokeColor.s}%, \${strokeColor.l}%)\`;
c.stroke();
increment += wave.frequency;</code></pre>
    </div>
</div>

Toggling the 'Dynamic' switch turned the static wave into an undulating laser beam that cycled colors while contracting and expanding like a breathing ribbon.`,
            keyLearnings: [
                "Generating smooth 2D wave shapes by stepping across horizontal coordinates.",
                "Modulating amplitude, frequency, and phase offsets dynamically.",
                "Hooking dat.GUI controllers to live canvas animation variables."
            ],
            mathPhysics: `y(i) = \\frac{H}{2} + A \\cdot \\sin(i \\cdot \\lambda + \\omega t) \\cdot \\sin(\\omega t)`,
            codeSnippet: `// Dynamic sine wave calculation
for (let i = 0; i < canvas.width; i++) {
    if (wave.isDynamic) {
        c.lineTo(i, wave.y + Math.sin(i * wave.wavelength + increment) * wave.amplitude * Math.sin(increment));
    } else {
        c.lineTo(i, wave.y + Math.sin(i * wave.wavelength + increment) * wave.amplitude);
    }
}`
        },
        runnerType: "native",
        tweakParams: {
            amplitude: { min: 10, max: 150, step: 5, default: 60, label: "Wave Height" },
            frequency: { min: 0.002, max: 0.05, step: 0.002, default: 0.01, label: "Frequency" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let increment = 0;

            let animId;
            function loop() {
                ctx.fillStyle = 'rgba(11, 15, 25, 0.15)';
                ctx.fillRect(0, 0, w, h);

                ctx.beginPath();
                ctx.moveTo(0, h / 2);
                for (let i = 0; i < w; i++) {
                    const y = h / 2 + Math.sin(i * 0.015 + increment) * params.amplitude * Math.sin(increment * 0.5);
                    ctx.lineTo(i, y);
                }

                const hue = Math.abs(Math.sin(increment * 0.5)) * 360;
                ctx.strokeStyle = `hsl(${hue}, 90%, 60%)`;
                ctx.lineWidth = 3;
                ctx.stroke();

                increment += params.frequency;
                animId = requestAnimationFrame(loop);
            }
            loop();

            return { cleanup: () => cancelAnimationFrame(animId) };
        }
    },
    {
        id: "circular-motion",
        title: "Orbital Circular Motion & Light Trails",
        category: "simulations",
        githubUrl: "https://github.com/Shadow-sama287/circular-motion",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Trigonometry", "Light Trails", "Particle Spiral", "Mouse Magnet"],
        status: "GitHub Repo",
        shortDesc: "Spinning particle orbits creating luminescent spiral light trails around mouse click events.",
        narrative: {
            story: `I wanted to create particles that drift freely across the screen until you hold down the mouse button, pulling them into smooth orbital rings around your cursor.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Tracking mouse button press state</h5>
        <p>I added mousedown and mouseup event listeners to toggle orbit state when the left mouse button is held.</p>
        <pre><code>let isMousePressed = false;
addEventListener('mousedown', (event) =&gt; {
    if (event.button === 0) isMousePressed = true;
});
addEventListener('mouseup', (event) =&gt; {
    if (event.button === 0) isMousePressed = false;
});</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Orbital easing towards cursor</h5>
        <p>When mouse is pressed, I eased the particle orbit center toward the mouse while computing polar trig positions.</p>
        <pre><code>if (isMousePressed) {
    this.orbitCenter.x += (mouse.x - this.orbitCenter.x) * 0.02;
    this.orbitCenter.y += (mouse.y - this.orbitCenter.y) * 0.02;

    const targetX = this.orbitCenter.x + Math.cos(this.radians) * this.distanceFromCenter.x;
    const targetY = this.orbitCenter.y + Math.sin(this.radians) * this.distanceFromCenter.y;
    this.x += (targetX - this.x) * 0.05;
    this.y += (targetY - this.y) * 0.05;
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Drawing position stroke trails</h5>
        <p>I drew line strokes between consecutive frame positions over a light semi-transparent clear rect to create glowing trails.</p>
        <pre><code>c.beginPath();
c.strokeStyle = this.color;
c.lineWidth = this.radius;
c.moveTo(lastPoint.x, lastPoint.y);
c.lineTo(this.x, this.y);
c.stroke();</code></pre>
    </div>
</div>

Holding down the left mouse button caused 250 drifting particles to pull inward and spin in smooth luminescent rings around the cursor, leaving glowing light trails.`,
            keyLearnings: [
                "Mouse click state tracking for polar motion transitions.",
                "Eased orbital center tracking towards cursor coordinates.",
                "Drawing stroke segments between previous and current particle positions."
            ],
            mathPhysics: `x = x_{\\text{mouse}} + R_x \\cos(\\theta), \\quad y = y_{\\text{mouse}} + R_y \\sin(\\theta)`,
            codeSnippet: `// Orbital position easing
this.orbitCenter.x += (mouse.x - this.orbitCenter.x) * 0.02;
this.orbitCenter.y += (mouse.y - this.orbitCenter.y) * 0.02;

const targetX = this.orbitCenter.x + Math.cos(this.radians) * this.distanceFromCenter.x;
const targetY = this.orbitCenter.y + Math.sin(this.radians) * this.distanceFromCenter.y;`
        },
        runnerType: "native",
        tweakParams: {
            particleCount: { min: 20, max: 120, step: 10, default: 50, label: "Particle Count" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let mouse = { x: w / 2, y: h / 2 };

            function onMouseMove(e) {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            }
            canvas.addEventListener('mousemove', onMouseMove);

            class Particle {
                constructor() {
                    this.x = w / 2; this.y = h / 2;
                    this.radians = Math.random() * Math.PI * 2;
                    this.dist = Math.random() * 80 + 30;
                    this.lastMouse = { x: w / 2, y: h / 2 };
                }
                update() {
                    const last = { x: this.x, y: this.y };
                    this.radians += 0.04;
                    this.lastMouse.x += (mouse.x - this.lastMouse.x) * 0.05;
                    this.lastMouse.y += (mouse.y - this.lastMouse.y) * 0.05;

                    this.x = this.lastMouse.x + Math.cos(this.radians) * this.dist;
                    this.y = this.lastMouse.y + Math.sin(this.radians) * this.dist;

                    ctx.beginPath();
                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 2;
                    ctx.moveTo(last.x, last.y);
                    ctx.lineTo(this.x, this.y);
                    ctx.stroke();
                }
            }

            let particles = [];
            function init() {
                particles = [];
                for (let i = 0; i < params.particleCount; i++) particles.push(new Particle());
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = 'rgba(9, 13, 22, 0.1)';
                ctx.fillRect(0, 0, w, h);

                while (particles.length < params.particleCount) particles.push(new Particle());
                while (particles.length > params.particleCount) particles.pop();

                for (let p of particles) p.update();
                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    canvas.removeEventListener('mousemove', onMouseMove);
                }
            };
        }
    },
    {
        id: "galactic-light-trails",
        title: "Galactic Light Trails & Cosmic Vortex",
        category: "simulations",
        githubUrl: "https://github.com/Shadow-sama287/galactic-light-trails",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Space Physics", "Galactic Vortex", "Particle Trails", "Cosmic FX"],
        status: "GitHub Repo",
        shortDesc: "Hypnotic galaxy vortex effect with rotating star trails and cosmic alpha blending.",
        narrative: {
            story: `I wanted to replicate star trails spinning around a central galaxy core, where holding down the mouse speeds up rotation and thins out background clearing to form long glowing rings.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Matrix rotation around canvas center</h5>
        <p>I translated context origin to center screen and rotated the canvas context on every frame.</p>
        <pre><code>c.save();
c.translate(canvas.width / 2, canvas.height / 2);
c.rotate(incrementalRadians);
particles.forEach(particle =&gt; { particle.update(); });
c.restore();</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Interactive mouse click acceleration & alpha fade</h5>
        <p>Holding mousedown gradually reduces background clear alpha down to 0.05 while ramping rotation speed.</p>
        <pre><code>if (mouseDown && alpha &gt; 0.05) {
    alpha -= 0.005;
    if (speedOfRotation &lt; 0.01) speedOfRotation += 0.0001;
} else if (!mouseDown && alpha &lt; 0.8) {
    alpha += 0.005;
    if (speedOfRotation &gt; 0.001) speedOfRotation -= 0.0001;
}</code></pre>
    </div>
</div>

Holding down the mouse button gradually cleared the dark background, causing the star field to accelerate into a high-speed spinning cosmic vortex of bright cyan and white star trails.`,
            keyLearnings: [
                "Canvas matrix transformation: translate(center) + rotate(radians).",
                "Dynamic background clear alpha manipulation for persistent light trails.",
                "Rotational velocity acceleration on mouse click inputs."
            ],
            mathPhysics: `\\theta_{t+1} = \\theta_t + \\omega_{\\text{rot}}, \\quad \\alpha \\leftarrow \\alpha - \\Delta\\alpha \\text{ on mousedown}`,
            codeSnippet: `// Galaxy vortex rotation & trail alpha shift
c.translate(canvas.width / 2, canvas.height / 2);
c.rotate(incrementalRadians);

if (mouseDown && alpha > 0.05) {
    alpha -= 0.005;
    if (speedOfRotation < 0.01) speedOfRotation += 0.0001;
}`
        },
        runnerType: "native",
        tweakParams: {
            starCount: { min: 50, max: 300, step: 20, default: 150, label: "Star Count" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;

            class Star {
                constructor() {
                    this.distance = Math.random() * (Math.min(w, h) * 0.4) + 10;
                    this.radians = Math.random() * Math.PI * 2;
                    this.radius = Math.random() * 2 + 0.5;
                    this.color = `hsl(${Math.random() * 60 + 190}, 100%, 75%)`;
                }
                update() {
                    this.radians += 0.015 * (100 / this.distance);
                    this.x = w / 2 + Math.cos(this.radians) * this.distance;
                    this.y = h / 2 + Math.sin(this.radians) * this.distance;
                }
                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            let stars = [];
            function init() {
                stars = [];
                for (let i = 0; i < params.starCount; i++) stars.push(new Star());
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = 'rgba(5, 7, 15, 0.08)';
                ctx.fillRect(0, 0, w, h);

                while (stars.length < params.starCount) stars.push(new Star());
                while (stars.length > params.starCount) stars.pop();

                for (let s of stars) {
                    s.update();
                    s.draw();
                }
                animId = requestAnimationFrame(loop);
            }
            loop();

            return { cleanup: () => cancelAnimationFrame(animId) };
        }
    },
    {
        id: "particle-tunnels",
        title: "3D Perspective Particle Tunnels",
        category: "simulations",
        githubUrl: "https://github.com/Shadow-sama287/particle-tunnels",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["3D Perspective", "Tunnel Effect", "Depth Scale", "Visual Warp"],
        status: "GitHub Repo",
        shortDesc: "Expanding radial particle tunnel rings emitting periodically from mouse position.",
        narrative: {
            story: `I wanted to create expanding particle rings that spawn periodically at cursor coordinates, producing a continuous tunnel burst effect.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Setting up High-DPI canvas transform</h5>
        <p>I configured devicePixelRatio scaling and defined radial background gradients for depth.</p>
        <pre><code>canvas.width = innerWidth * dpr;
canvas.height = innerHeight * dpr;
c.setTransform(dpr, 0, 0, dpr, 0, 0);</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Polar velocity ring spawner</h5>
        <p>I wrote a spawnRing function that emits 60 particles evenly around a 360-degree radial angle.</p>
        <pre><code>function spawnRing(x, y) {
    for (let i = 0; i &lt; particlesCount; i++) {
        const radian = (Math.PI * 2) / particlesCount;
        const speed = randomRange(2.5, 5.5);
        particles.push(new Circle(x, y, randomRange(1.8, 3.6), colors[i % colors.length], {
            x: Math.cos(radian * i) * speed,
            y: Math.sin(radian * i) * speed
        }));
    }
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Periodic ring generation & lighter blending</h5>
        <p>I scheduled recurring ring spawns every 220ms using setTimeout while setting globalCompositeOperation to 'lighter'.</p>
        <pre><code>function generateRing() {
    spawnRing(mouse.x, mouse.y);
    setTimeout(generateRing, 220);
}
c.globalCompositeOperation = 'lighter';</code></pre>
    </div>
</div>

Every 220 milliseconds, a new glowing ring of multi-colored particles expanded outward from the mouse cursor, fading into the dark radial gradient background.`,
            keyLearnings: [
                "High-DPI devicePixelRatio canvas scaling setup.",
                "Polar ring spawner using trigonometric angle distribution.",
                "Additive globalCompositeOperation ('lighter') for glowing particle trails."
            ],
            mathPhysics: `v_x = v \\cos\\left(\\frac{2\\pi i}{N}\\right), \\quad v_y = v \\sin\\left(\\frac{2\\pi i}{N}\\right)`,
            codeSnippet: `// Periodic ring spawner
function spawnRing(x, y) {
    for (let i = 0; i < particlesCount; i++) {
        const radian = (Math.PI * 2) / particlesCount;
        const speed = randomRange(2.5, 5.5);
        particles.push(new Circle(x, y, 3, colors[i % colors.length], {
            x: Math.cos(radian * i) * speed,
            y: Math.sin(radian * i) * speed
        }));
    }
}`
        },
        runnerType: "native",
        tweakParams: {
            tunnelSpeed: { min: 2, max: 20, step: 1, default: 8, label: "Tunnel Warp Speed" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let particles = [];

            class TunnelParticle {
                constructor() {
                    this.angle = Math.random() * Math.PI * 2;
                    this.speed = Math.random() * 4 + 2;
                    this.x = w / 2; this.y = h / 2;
                    this.r = Math.random() * 3 + 1;
                    this.ttl = 80;
                }
                update() {
                    this.x += Math.cos(this.angle) * this.speed;
                    this.y += Math.sin(this.angle) * this.speed;
                    this.ttl--;
                }
                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                    ctx.fillStyle = '#a177ff';
                    ctx.fill();
                }
            }

            function init() {
                particles = [];
                for (let i = 0; i < 60; i++) particles.push(new TunnelParticle());
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = 'rgba(7, 10, 18, 0.2)';
                ctx.fillRect(0, 0, w, h);

                for (let i = particles.length - 1; i >= 0; i--) {
                    particles[i].update();
                    particles[i].draw();
                    if (particles[i].ttl <= 0) particles.splice(i, 1);
                }

                if (particles.length < 50) {
                    for (let i = 0; i < 20; i++) particles.push(new TunnelParticle());
                }

                animId = requestAnimationFrame(loop);
            }
            loop();

            return { cleanup: () => cancelAnimationFrame(animId) };
        }
    },
    {
        id: "random-walker-perlin",
        title: "Random Walker (Perlin Noise)",
        category: "simulations",
        githubUrl: "https://github.com/Shadow-sama287/random-walker-perlinNoise",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Perlin Noise", "Organic Motion", "Procedural Generation", "Simulations"],
        status: "GitHub Repo",
        shortDesc: "Organic fluid movement using Perlin noise map instead of uniform random steps.",
        narrative: {
            story: `I wanted to evaluate 2D Perlin noise spatial drift across 100 HSL nodes, allowing them to draw smooth, non-linear trajectories across a soft light background.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Initializing walker nodes with time offsets</h5>
        <p>I pushed 100 circles into an array, assigning each node a slightly offset time variable to prevent overlapping trajectories.</p>
        <pre><code>for (let i = 0; i &lt; 100; i++) {
    circles.push(new Circle(canvas.width / 2, canvas.height / 2, 5, \`hsl(\${Math.random() * 60 + 180}, 100%, 50%)\`, i * 0.01));
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Evaluating Noise coordinates</h5>
        <p>On every frame update, I mapped noise output directly to X and Y coordinates on the canvas.</p>
        <pre><code>circles.forEach(circle =&gt; {
    circle.update();
    circle.x = noise(time + circle.offset + 20) * canvas.width;
    circle.y = noise(time + circle.offset) * canvas.height;
});
time += 0.005;</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Trail persistence with Tweakpane toggle</h5>
        <p>I added a semi-transparent light clear fill with a Tweakpane binding to toggle trail erasing.</p>
        <pre><code>c.fillStyle = 'rgba(255,255,255,0.3)';
if (params.isErasable) {
    c.fillRect(0, 0, canvas.width, canvas.height);
}</code></pre>
    </div>
</div>

100 blue-green nodes drifted across the white canvas in fluid, winding paths without ever colliding or taking jarring random jumps.`,
            keyLearnings: [
                "Evaluating 2D Perlin noise over time offsets.",
                "Constructing multi-node walker arrays with unique noise seeds.",
                "Controlling canvas trail persistence with alpha fills."
            ],
            mathPhysics: `x(t) = \\text{Noise}(t + \\text{offset}_x) \\cdot W, \\quad y(t) = \\text{Noise}(t + \\text{offset}_y) \\cdot H`,
            codeSnippet: `// Perlin noise walker update
circles.forEach(circle => {
    circle.update();
    circle.x = noise(time + circle.offset + 20) * canvas.width;
    circle.y = noise(time + circle.offset) * canvas.height;
});
time += 0.005;`
        },
        runnerType: "native",
        tweakParams: {
            stepSize: { min: 1, max: 10, step: 1, default: 3, label: "Step Distance" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let x = w / 2, y = h / 2;
            let tx = 0;

            function pseudoNoise(t) {
                return (Math.sin(t) + Math.sin(t * 2.3) + Math.sin(t * 5.1)) / 3;
            }

            let animId;
            function loop() {
                ctx.fillStyle = 'rgba(9, 13, 22, 0.02)';
                ctx.fillRect(0, 0, w, h);

                const angle = pseudoNoise(tx) * Math.PI * 4;
                x += Math.cos(angle) * params.stepSize;
                y += Math.sin(angle) * params.stepSize;

                if (x < 0) x = w; if (x > w) x = 0;
                if (y < 0) y = h; if (y > h) y = 0;

                ctx.beginPath();
                ctx.arc(x, y, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `hsl(${tx * 50 % 360}, 90%, 65%)`;
                ctx.fill();

                tx += 0.01;
                animId = requestAnimationFrame(loop);
            }
            loop();

            return { cleanup: () => cancelAnimationFrame(animId) };
        }
    },
    {
        id: "rectangle-collision",
        title: "Rectangle AABB Collision Detection",
        category: "physics",
        githubUrl: null,
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["AABB Math", "Bounding Box", "Game Physics", "Collision Check"],
        status: "Local Showcase",
        shortDesc: "Axis-Aligned Bounding Box (AABB) intersection check between rectangular game entities.",
        narrative: {
            story: `I wanted to build a complete 2D rectangle collision physics engine from scratch—handling AABB overlap checks, calculating collision normal directions, exchanging momentum along normal vectors, and drawing heading direction lines.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Rendering heading velocity direction lines</h5>
        <p>I started by drawing a line vector from each rectangle's center extending in the direction of its velocity.</p>
        <pre><code>const centerX = this.x + this.width / 2;
const centerY = this.y + this.height / 2;
const scale = 40;
c.moveTo(centerX, centerY);
c.lineTo(centerX + this.velocity.x * scale, centerY + this.velocity.y * scale);
c.stroke();</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. AABB intersection detection</h5>
        <p>I wrote rectIntersect to test whether two rectangles overlap on both X and Y axes simultaneously.</p>
        <pre><code>function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
    if (x2 &gt; w1 + x1 || x1 &gt; w2 + x2 || y2 &gt; h1 + y1 || y1 &gt; h2 + y2) {
        return false;
    }
    return true;
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Normal determination & impulse momentum exchange</h5>
        <p>I calculated overlap distance on each axis to determine collision normal, exchanged normal velocities, and separated overlapping boxes.</p>
        <pre><code>const impulse = -(1 + restitution) * velocityAlongNormal / (1 / object1.mass + 1 / object2.mass);
object1.velocity.x += impulse * normalX / object1.mass;
object1.velocity.y += impulse * normalY / object1.mass;</code></pre>
    </div>
</div>

The bouncing rectangles bumped off each other cleanly along their collision surface normals, swapping momentum and flashing bright cyan without sticking together.`,
            keyLearnings: [
                "AABB 4-way coordinate overlap check.",
                "Determining collision normal vectors from minimum axis overlap.",
                "Impulse-based elastic momentum exchange and positional separation."
            ],
            mathPhysics: `\\text{Overlap} = (x_1 < x_2 + w_2) \\land (x_1 + w_1 > x_2) \\land (y_1 < y_2 + h_2) \\land (y_1 + h_1 > y_2)`,
            codeSnippet: `// AABB rectangle intersection check
function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
    if (x2 > w1 + x1 || x1 > w2 + x2 || y2 > h1 + y1 || y1 > h2 + y2) {
        return false;
    }
    return true;
}`
        },
        runnerType: "native",
        tweakParams: {
            rectSize: { min: 40, max: 120, step: 10, default: 70, label: "Box Size" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;

            let target = { x: w / 2 - 45, y: h / 2 - 45, w: 90, h: 90 };
            let mouseBox = { x: 0, y: 0, w: params.rectSize, h: params.rectSize };

            function onMouseMove(e) {
                const rect = canvas.getBoundingClientRect();
                mouseBox.x = e.clientX - rect.left - mouseBox.w / 2;
                mouseBox.y = e.clientY - rect.top - mouseBox.h / 2;
            }
            canvas.addEventListener('mousemove', onMouseMove);

            let animId;
            function loop() {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(0, 0, w, h);

                mouseBox.w = params.rectSize;
                mouseBox.h = params.rectSize;

                const colliding = (
                    mouseBox.x < target.x + target.w &&
                    mouseBox.x + mouseBox.w > target.x &&
                    mouseBox.y < target.y + target.h &&
                    mouseBox.y + mouseBox.h > target.y
                );

                ctx.fillStyle = colliding ? '#f43f5e' : '#38bdf8';
                ctx.fillRect(target.x, target.y, target.w, target.h);

                ctx.fillStyle = colliding ? 'rgba(244, 63, 94, 0.4)' : 'rgba(56, 189, 248, 0.4)';
                ctx.fillRect(mouseBox.x, mouseBox.y, mouseBox.w, mouseBox.h);

                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    canvas.removeEventListener('mousemove', onMouseMove);
                }
            };
        }
    },
    {
        id: "multi-collision-sandbox",
        title: "Multi-Object Collision Sandbox",
        category: "physics",
        githubUrl: null,
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Multi-Body Physics", "Elastic Vector", "Sandbox Engine"],
        status: "Local Showcase",
        shortDesc: "Interactive multi-particle collision playground with distance spawn validation.",
        narrative: {
            story: `I wanted to simulate a dense sandbox of 2,500 bouncing particles that collide elastically with each other while brightening when close to the mouse cursor.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Preventing overlapping spawns across 2500 circles</h5>
        <p>During initialization, I checked spawn distance against all existing circles, re-generating coordinates if an overlap occurred.</p>
        <pre><code>if (i != 0) {
    for (let j = 0; j &lt; circleArray.length; j++) {
        if (distance(x, y, circleArray[j].x, circleArray[j].y) - radius * 2 &lt; 0) {
            x = randomIntFromRange(radius, canvas.width - radius);
            y = randomIntFromRange(radius, canvas.height - radius);
            j = -1;
        }
    }
}</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Rotating velocities for 1D momentum swaps</h5>
        <p>When two particles collide, I rotate velocity vectors to the collision angle, swap 1D velocities, and rotate back.</p>
        <pre><code>const u1 = rotate(theParticle.velocity, angle);
const u2 = rotate(otherParticle.velocity, angle);
const v1 = { x: (u1.x * (m1 - m2) + 2 * m2 * u2.x) / (m1 + m2), y: u1.y };
const v1Final = rotate(v1, -angle);</code></pre>
    </div>

    <div class="build-stage">
        <h5>3. Mouse proximity opacity illumination</h5>
        <p>I added mouse proximity checks to increase particle opacity when within 60px of the cursor.</p>
        <pre><code>if (distance(mouse.x, mouse.y, this.x, this.y) &lt; 60 && this.opacity &lt;= 1) {
    this.opacity += 0.085;
} else if (this.opacity &gt; 0) {
    this.opacity -= 0.09;
}</code></pre>
    </div>
</div>

Hovering over the dense field of 2,500 particles illuminated a glowing circle of bouncing nodes that exchanged velocities seamlessly.`,
            keyLearnings: [
                "Non-overlapping particle spawn loop verification.",
                "2D velocity vector rotation onto 1D collision normals.",
                "Mouse proximity opacity illumination."
            ],
            mathPhysics: `\\vec{u}_1 = \\mathbf{R}(\\theta)\\vec{v}_1, \\quad v_{1x}' = \\frac{u_{1x}(m_1 - m_2) + 2m_2 u_{2x}}{m_1 + m_2}, \\quad \\vec{v}_1^{\\text{final}} = \\mathbf{R}(-\\theta)\\vec{v}_1'`,
            codeSnippet: `// 2D vector rotation collision swap
const u1 = rotate(theParticle.velocity, angle);
const u2 = rotate(otherParticle.velocity, angle);
const v1 = { x: (u1.x * (m1 - m2) + 2 * m2 * u2.x) / (m1 + m2), y: u1.y };
const v1Final = rotate(v1, -angle);`
        },
        runnerType: "native",
        tweakParams: {
            count: { min: 10, max: 60, step: 5, default: 25, label: "Particle Count" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let particles = [];

            class P {
                constructor() {
                    this.r = 12;
                    this.x = Math.random() * (w - 50) + 25;
                    this.y = Math.random() * (h - 50) + 25;
                    this.vx = (Math.random() - 0.5) * 4;
                    this.vy = (Math.random() - 0.5) * 4;
                    this.color = `hsl(${Math.random() * 360}, 80%, 65%)`;
                }
                update() {
                    if (this.x - this.r < 0 || this.x + this.r > w) this.vx *= -1;
                    if (this.y - this.r < 0 || this.y + this.r > h) this.vy *= -1;
                    this.x += this.vx;
                    this.y += this.vy;
                }
                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            function init() {
                particles = [];
                for (let i = 0; i < params.count; i++) particles.push(new P());
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = '#0b0f19';
                ctx.fillRect(0, 0, w, h);

                while (particles.length < params.count) particles.push(new P());
                while (particles.length > params.count) particles.pop();

                for (let p of particles) {
                    p.update();
                    p.draw();
                }
                animId = requestAnimationFrame(loop);
            }
            loop();

            return { cleanup: () => cancelAnimationFrame(animId), reinit: init };
        }
    },
    {
        id: "interactive-canvas-basics",
        title: "Interactive Circle Hover Expansion",
        category: "learning",
        githubUrl: null,
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Canvas Basics", "OOP Class", "Mouse Interaction", "Radius Grow"],
        status: "Local Showcase",
        shortDesc: "600 particles bouncing off screen edges and expanding on mouse hover.",
        narrative: {
            story: `This was one of my very first HTML5 canvas experiments! I wanted to render 600 colored circles bouncing off window edges that swell up as your cursor hovers nearby.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Constructing circle objects with random color palettes</h5>
        <p>I defined a Circle class picking random fill colors from a curated palette array.</p>
        <pre><code>this.strokeColor = colorArrayL[Math.floor(Math.random() * colorArrayL.length)];
this.fillColor = colorArrayL[Math.floor(Math.random() * colorArrayL.length)];</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Proximity radius expansion & shrinking</h5>
        <p>I checked mouse proximity within 75px, expanding radius up to maxRadius when close and shrinking back down when far.</p>
        <pre><code>if (mouse.x - this.x &gt; -visibility && mouse.x - this.x &lt; visibility &&
    mouse.y - this.y &gt; -visibility && mouse.y - this.y &lt; visibility) {
    if (this.radius &lt; maxRadius) this.radius += 2;
} else if (this.radius &gt; this.minRadius) {
    this.radius -= 1;
}</code></pre>
    </div>
</div>

Moving the cursor across the grid of 600 tiny circles caused circles under the mouse to smoothly expand into colorful pastel bubbles before shrinking back down.`,
            keyLearnings: [
                "Object Oriented Programming (OOP) in Canvas using JavaScript constructors.",
                "Proximity checks: checking Math.abs(mouse.x - circle.x) < visibility.",
                "Smooth radius expansion and shrinking boundaries."
            ],
            mathPhysics: `r_{t+1} = \\min(r_t + 2, r_{\\text{max}}) \\quad \\text{if } \\|\\mathbf{x} - \\mathbf{x}_{\\text{mouse}}\\| < \\text{visibility}`,
            codeSnippet: `// Proximity expansion loop
if (mouse.x - this.x > -visibility && mouse.x - this.x < visibility &&
    mouse.y - this.y > -visibility && mouse.y - this.y < visibility) {
    if (this.radius < maxRadius) {
        this.radius += 2;
    }
} else if (this.radius > this.minRadius) {
    this.radius -= 1;
}`
        },
        runnerType: "native",
        tweakParams: {
            maxRadius: { min: 15, max: 60, step: 5, default: 35, label: "Max Expand Radius" },
            circleCount: { min: 100, max: 800, step: 50, default: 400, label: "Circle Count" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let mouse = { x: -1000, y: -1000 };
            let colors = ['#fe5d9f', '#f686bd', '#f4bbd3', '#f1e4f3', '#38bdf8'];

            function onMouseMove(e) {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            }
            canvas.addEventListener('mousemove', onMouseMove);

            class Circle {
                constructor() {
                    this.radius = Math.random() * 3 + 1;
                    this.minRadius = this.radius;
                    this.x = Math.random() * (w - this.radius * 2) + this.radius;
                    this.y = Math.random() * (h - this.radius * 2) + this.radius;
                    this.dx = (Math.random() - 0.5) * 4;
                    this.dy = (Math.random() - 0.5) * 4;
                    this.color = colors[Math.floor(Math.random() * colors.length)];
                }
                update() {
                    if (this.x + this.radius > w || this.x - this.radius < 0) this.dx *= -1;
                    if (this.y + this.radius > h || this.y - this.radius < 0) this.dy *= -1;

                    this.x += this.dx;
                    this.y += this.dy;

                    if (mouse.x - this.x > -60 && mouse.x - this.x < 60 &&
                        mouse.y - this.y > -60 && mouse.y - this.y < 60) {
                        if (this.radius < params.maxRadius) this.radius += 2;
                    } else if (this.radius > this.minRadius) {
                        this.radius -= 1;
                    }
                }
                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            let circles = [];
            function init() {
                circles = [];
                for (let i = 0; i < params.circleCount; i++) circles.push(new Circle());
            }
            init();

            let animId;
            function loop() {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(0, 0, w, h);

                while (circles.length < params.circleCount) circles.push(new Circle());
                while (circles.length > params.circleCount) circles.pop();

                for (let c of circles) {
                    c.update();
                    c.draw();
                }
                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    canvas.removeEventListener('mousemove', onMouseMove);
                },
                reinit: init
            };
        }
    },
    {
        id: "canvas-boilerplate",
        title: "HTML5 Canvas Starter Boilerplate",
        category: "templates",
        githubUrl: "https://github.com/Shadow-sama287/html-canvas-boilerplate",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Webpack 5", "Babel", "Boilerplate", "ES6 Starter"],
        status: "GitHub Repo",
        shortDesc: "My reusable Webpack & Babel starter template for quickly bootstrapping HTML5 Canvas projects.",
        narrative: {
            story: `It all started with this base template! I built this project to stop copy-pasting window resize listeners, Webpack bundlers, and animation loop functions every time I started a new canvas experiment.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Binding window resize listeners</h5>
        <p>I attached event listeners to update canvas dimensions automatically whenever the browser window resizes.</p>
        <pre><code>addEventListener('resize', () =&gt; {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    init();
});</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Structuring requestAnimationFrame loop</h5>
        <p>I set up a clean animation loop skeleton with clearRect rendering.</p>
        <pre><code>function animate() {
    requestAnimationFrame(animate);
    c.clearRect(0, 0, canvas.width, canvas.height);
}</code></pre>
    </div>
</div>

With the boilerplate configured, running \`npm start\` instantly spun up a hot-reloading dev server with window resize listeners ready for new canvas experiments.`,
            keyLearnings: [
                "Webpack dev-server setup for hot-reloading canvas apps.",
                "Automated canvas width/height window resize listeners.",
                "Utility helper exports."
            ],
            mathPhysics: `W_{\\text{canvas}} = W_{\\text{window}}, \\quad H_{\\text{canvas}} = H_{\\text{window}}`,
            codeSnippet: `// Resize listener boilerplate
addEventListener('resize', () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    init();
});`
        },
        runnerType: "native",
        tweakParams: {
            speed: { min: 1, max: 5, step: 1, default: 2, label: "Animation Speed" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let angle = 0;

            let animId;
            function loop() {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(0, 0, w, h);

                ctx.save();
                ctx.translate(w / 2, h / 2);
                ctx.rotate(angle);

                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 3;
                ctx.strokeRect(-60, -60, 120, 120);
                ctx.restore();

                angle += params.speed * 0.01;
                animId = requestAnimationFrame(loop);
            }
            loop();

            return { cleanup: () => cancelAnimationFrame(animId) };
        }
    },
    {
        id: "2d-player-template",
        title: "2D Player Physics & Game Starter",
        category: "templates",
        githubUrl: "https://github.com/Shadow-sama287/2d-player-template",
        liveUrl: null,
        dockerCommand: null,
        dockerHubUrl: null,
        tags: ["Game Template", "Player Physics", "Keyboard Handler", "Canvas Starter"],
        status: "GitHub Repo",
        shortDesc: "Modular starter template for 2D canvas games featuring player movement physics and input handlers.",
        narrative: {
            story: `I wanted a clean starter template for 2D player-based games that handles keyboard arrow listeners, velocity updating, and screen boundary clamping cleanly.

<div class="build-log">
    <div class="build-stage">
        <h5>1. Key state input tracking</h5>
        <p>I attached keydown event listeners to map arrow keys and WASD codes to boolean press states.</p>
        <pre><code>addEventListener('keydown', ({ keyCode }) =&gt; {
    switch (keyCode) {
        case 65: keys.left.pressed = true; break;
        case 68: keys.right.pressed = true; break;
    }
});</code></pre>
    </div>

    <div class="build-stage">
        <h5>2. Position updates & boundary clamping</h5>
        <p>On every frame update, I added velocity vectors to position coordinates and clamped the player inside the canvas.</p>
        <pre><code>player.position.x += player.velocity.x;
player.position.y += player.velocity.y;</code></pre>
    </div>
</div>

Pressing arrow keys smoothly moved the player square around the screen with responsive velocity damping and zero input latency.`,
            keyLearnings: [
                "Decoupling input listeners from execution frame loops.",
                "Smooth horizontal velocity acceleration.",
                "State-driven player object architecture."
            ],
            mathPhysics: `\\mathbf{x}_{t+1} = \\mathbf{x}_t + \\mathbf{v}_t \\cdot \\Delta t`,
            codeSnippet: `// Keydown listener switch
addEventListener('keydown', ({ keyCode }) => {
    switch (keyCode) {
        case 65: keys.left.pressed = true; break;
        case 68: keys.right.pressed = true; break;
    }
});`
        },
        runnerType: "native",
        tweakParams: {
            speed: { min: 2, max: 10, step: 1, default: 5, label: "Player Speed" }
        },
        nativeScript: function(canvas, ctx, params) {
            let w = canvas.width;
            let h = canvas.height;
            let player = { x: w / 2 - 20, y: h / 2 - 20, w: 40, h: 40, color: '#10b981' };

            let keys = {};
            function onKeyDown(e) { keys[e.code] = true; }
            function onKeyUp(e) { keys[e.code] = false; }
            window.addEventListener('keydown', onKeyDown);
            window.addEventListener('keyup', onKeyUp);

            let animId;
            function loop() {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(0, 0, w, h);

                const spd = params.speed;
                if (keys['KeyW'] || keys['ArrowUp']) player.y -= spd;
                if (keys['KeyS'] || keys['ArrowDown']) player.y += spd;
                if (keys['KeyA'] || keys['ArrowLeft']) player.x -= spd;
                if (keys['KeyD'] || keys['ArrowRight']) player.x += spd;

                if (player.x < 0) player.x = 0;
                if (player.x + player.w > w) player.x = w - player.w;
                if (player.y < 0) player.y = 0;
                if (player.y + player.h > h) player.y = h - player.h;

                ctx.fillStyle = player.color;
                ctx.fillRect(player.x, player.y, player.w, player.h);

                animId = requestAnimationFrame(loop);
            }
            loop();

            return {
                cleanup: () => {
                    cancelAnimationFrame(animId);
                    window.removeEventListener('keydown', onKeyDown);
                    window.removeEventListener('keyup', onKeyUp);
                }
            };
        }
    }
];
