var canvas = document.querySelector('canvas');
var c = canvas.getContext('2d');

canvas.height = (window.innerHeight) - 3.5;
canvas.width = (window.innerWidth) - 0;

var radius = 30;
var x = Math.random() * (innerWidth - radius * 2) + radius;
var y = Math.random() * (innerHeight - radius * 2) + radius;
var dx = (Math.random() - 0.5) * 9;
var dy = (Math.random() - 0.5) * 9;
var bgColor = 'white';  // Store background color


function animation() {
    requestAnimationFrame(animation);

    // Fill background with stored color (persists)
    c.fillStyle = bgColor;
    c.fillRect(0, 0, canvas.width, canvas.height);

    if (x + radius > window.innerWidth || x - radius < 0) { //bounce-back boundary X-axis
        dx = -dx;
        bgColor = getRandomColor();
    }
    if (y + radius > window.innerHeight || y - radius < 0) { //bounce-back boundary Y-axis
        dy = -dy;
        bgColor = getRandomColor();
    }

    c.beginPath();
    c.arc(x, y, radius, 0, Math.PI * 2, false);
    c.fillStyle = 'white';
    c.fill();
    c.strokeStyle = 'black';
    c.stroke();

    x += dx;
    y += dy;
}

animation();

function getRandomColor() {
    var letters = '0123456789ABCDEF'.split('');
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}