var canvas = document.querySelector('canvas');
var c = canvas.getContext('2d');

canvas.height = (window.innerHeight) - 3.5;
canvas.width = (window.innerWidth) - 0;

function Circle(x, y, radius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
    this.strokeColor = getRandomColor();

    this.draw = function () {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.strokeStyle = this.strokeColor;
        c.stroke();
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

        this.draw();
    }

}

var circleArray = [];
for (var i = 0; i <= 250; i++) {
    var x = Math.random() * (innerWidth - radius * 2) + radius;
    var y = Math.random() * (innerHeight - radius * 2) + radius;
    var dx = (Math.random() - 0.5) * 9;
    var dy = (Math.random() - 0.5) * 9;
    var radius = 30;
    circleArray.push(new Circle(x, y, radius, dx, dy));
}


function animation() {
    requestAnimationFrame(animation);
    c.clearRect(0, 0, innerWidth, innerHeight);

    for (var i = 0; i < circleArray.length; i++) {
        circleArray[i].update();
    }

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