import Game from './Game.js';

const canvas = document.querySelector('canvas');
const game = new Game(canvas);

addEventListener('resize', () => {
    game.setCanvasDimensions();
    game.init(); // Recalculate everything on resize
});

function animate() {
    requestAnimationFrame(animate);
    game.update();
    game.draw();
}

game.init();
animate();
