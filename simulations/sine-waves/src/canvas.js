// import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
// import { color3 } from './utils/colorArrays.js';


const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

// using dat.gui library
const dat = window.dat;
const gui = new dat.GUI();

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

// class Circle {
//     constructor(x, y, radius, color) {
//         this.x = x;
//         this.y = y;
//         this.radius = radius;
//         this.color = color;


//         this.draw = () => {
//             c.beginPath();
//             c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
//             c.fillStyle = this.color;
//             c.fill();
//             c.closePath();
//         }

//         this.update = () => {
//             //Start here

//             this.draw();
//         }
//     }
// }

const wave = {
    y: canvas.height / 2,
    wavelength: 0.015,
    amplitude: 50,
    frequency: 0.01,
    isDynamic: false
};

const strokeColor = {
    h: 155,
    s: 50,
    l: 50
}

const waveFolder = gui.addFolder('wave');
waveFolder.add(wave, 'y', 0, canvas.height)
waveFolder.add(wave, 'wavelength', -0.1, 0.1)
waveFolder.add(wave, 'amplitude', -300, 300)
waveFolder.add(wave, 'frequency', -0.05, 0.05)
waveFolder.add(wave, 'isDynamic').name('Dynamic')
waveFolder.open();

const colorFolder = gui.addFolder('color');
colorFolder.add(strokeColor, 'h', 0, 255);
colorFolder.add(strokeColor, 's', 0, 100);
colorFolder.add(strokeColor, 'l', 0, 100);

function init() {
}

// creating a variable to increment the frequency of wave
let increment = wave.frequency;
function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = 'rgba(0,0,0, 0.15)';
    c.fillRect(0, 0, canvas.width, canvas.height);

    c.beginPath();
    c.moveTo(0, canvas.height / 2);
    for (let i = 0; i < canvas.width; i++) {
        if (wave.isDynamic) {
            c.lineTo(i, wave.y + Math.sin(i * wave.wavelength + increment) * wave.amplitude * Math.sin(increment));
        } else {
            c.lineTo(i, wave.y + Math.sin(i * wave.wavelength + increment) * wave.amplitude);
        }
    }
    c.strokeStyle = `hsl(${Math.abs(strokeColor.h * Math.sin(increment))}, ${strokeColor.s}%, ${strokeColor.l}%)`;
    c.stroke();
    c.closePath();

    increment += wave.frequency

    c.fillText('dattebayo', mouse.x, mouse.y)
    //call the object.update() method
}

init();
animate();