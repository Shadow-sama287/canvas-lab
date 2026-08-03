var canvas = document.querySelector('canvas');
var c = canvas.getContext('2d');

canvas.height = (window.innerHeight) - 4;
canvas.width = (window.innerWidth) - 0;

window.addEventListener('resize', function () {
    canvas.height = (window.innerHeight) - 4;
    canvas.width = (window.innerWidth) - 0;

    init();
});

var mouse = {
    x: undefined,
    y: undefined
}

var maxRadius = 35;
var visibility = 75;

window.addEventListener('mousemove', function (event) {
    mouse.x = event.x;
    mouse.y = event.y;
})

//Instead of using the usual Random colors lets make an array of colors and pick one randomly from there
var colorArrayL = [
    '#fe5d9f',
    '#f686bd',
    '#f4bbd3',
    '#f1e4f3',
    '#d6d2d2'
];

function Circle(x, y, radius, minRadius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.minRadius = minRadius;
    this.dx = dx;
    this.dy = dy;
    this.strokeColor = colorArrayL[Math.floor(Math.random() * colorArrayL.length)];
    this.fillColor = colorArrayL[Math.floor(Math.random() * colorArrayL.length)];

    this.draw = function () {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.strokeStyle = this.strokeColor;
        // c.stroke();

        if (mouse.x - this.x > -visibility && mouse.x - this.x < visibility
            && mouse.y - this.y > -visibility && mouse.y - this.y < visibility
        ) {
            c.fillStyle = this.fillColor;
            c.fill()
        }

    }

    this.update = function () {
        if (this.x + this.radius > window.innerWidth || this.x - this.radius < 0) { //bounce-back boundary X-axis
            this.dx = -(this.dx);
            // bgColor = getRandomColor();
        }
        if (this.y + this.radius > window.innerHeight || this.y - this.radius < 0) { //bounce-back boundary Y-axis
            this.dy = -(this.dy);
            // bgColor = getRandomColor();
        }

        this.x += this.dx;
        this.y += this.dy;

        if (mouse.x - this.x > -visibility && mouse.x - this.x < visibility
            && mouse.y - this.y > -visibility && mouse.y - this.y < visibility
        ) {
            if (this.radius < maxRadius) {
                this.radius += 2;
            }
        } else if (this.radius > this.minRadius) {
            this.radius -= 1;
        }

        this.draw();
    }

}

var circleArray = [];
function init() {
    circleArray = [];
    for (var i = 0; i <= 600; i++) {
        var x = Math.random() * (innerWidth - radius * 2) + radius;
        var y = Math.random() * (innerHeight - radius * 2) + radius;
        var dx = (Math.random() - 0.5) * 9;
        var dy = (Math.random() - 0.5) * 9;
        var radius = (Math.random() * 4 + 1);
        var minRadius = Math.floor(((Math.random() * 5) + 1));
        circleArray.push(new Circle(x, y, radius, minRadius, dx, dy));
    }
}



function animation() {
    requestAnimationFrame(animation);
    c.clearRect(0, 0, innerWidth, innerHeight);

    for (var i = 0; i < circleArray.length; i++) {
        circleArray[i].update();
    }

}

init();
animation();

function getRandomColor() {
    var letters = '0123456789ABCDEF'.split('');
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}