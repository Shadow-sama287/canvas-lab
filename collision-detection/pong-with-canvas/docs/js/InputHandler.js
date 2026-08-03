export default class InputHandler {
    constructor(game) {
        this.game = game;

        this.paddleSpeed = {
            left: 0,
            right: 0
        };

        this.PADDLE_SPEED = 6;

        this.buttons = {
            p1Up: document.getElementById("p1-up-button"),
            p1Down: document.getElementById("p1-down-button"),
            p2Up: document.getElementById("p2-up-button"),
            p2Down: document.getElementById("p2-down-button")
        };

        this.touchZones = {
            p1Up: document.getElementById('touch-zone-p1-up'),
            p1Down: document.getElementById('touch-zone-p1-down'),
            p2Up: document.getElementById('touch-zone-p2-up'),
            p2Down: document.getElementById('touch-zone-p2-down')
        };

        this.playBtn = document.getElementById('play-btn');
        this.pauseBtn = document.getElementById('pause-btn');

        this.animationTimeout = null;

        this.playBtn.addEventListener('click', () => {
            clearTimeout(this.animationTimeout);
            this.game.startGame();
        });

        this.pauseBtn.addEventListener('click', () => {
            this.game.pauseGame();
        });

        addEventListener('keydown', (event) => {
            const key = event.key;

            if (key.toLowerCase() === 'w') {
                this.paddleSpeed.left = -this.PADDLE_SPEED;
                this.buttons.p1Up.classList.add('pressed');
            } else if (key.toLowerCase() === 's') {
                this.paddleSpeed.left = this.PADDLE_SPEED;
                this.buttons.p1Down.classList.add('pressed');
            }
            if (key === "ArrowUp") {
                this.paddleSpeed.right = -this.PADDLE_SPEED;
                this.buttons.p2Up.classList.add('pressed');
            } else if (key === "ArrowDown") {
                this.paddleSpeed.right = this.PADDLE_SPEED;
                this.buttons.p2Down.classList.add('pressed');
            }

            if (key === ' ' && !this.game.gameStarted) {
                this.game.startGame();
                return;
            }
            if (key === ' ' && this.game.gameStarted) {
                this.game.pauseGame();
                return;
            }
        });

        addEventListener('keyup', (event) => {
            const key = event.key;

            if (key.toLowerCase() === 'w' || key.toLowerCase() === 's') {
                this.paddleSpeed.left = 0;
                this.buttons.p1Up.classList.remove('pressed');
                this.buttons.p1Down.classList.remove('pressed');
            }
            if (key === "ArrowUp" || key === "ArrowDown") {
                this.paddleSpeed.right = 0;
                this.buttons.p2Up.classList.remove('pressed');
                this.buttons.p2Down.classList.remove('pressed');
            }
        });

        this.addPaddleListeners();
    }

    addSinglePaddleListener(element, playerSide, direction) {
        const startMove = (e) => {
            if (e.cancelable) e.preventDefault();

            if (playerSide === 'left') {
                this.paddleSpeed.left = direction * this.PADDLE_SPEED;
                if (direction < 0) this.buttons.p1Up.classList.add('pressed');
                else this.buttons.p1Down.classList.add('pressed');
            } else {
                this.paddleSpeed.right = direction * this.PADDLE_SPEED;
                if (direction < 0) this.buttons.p2Up.classList.add('pressed');
                else this.buttons.p2Down.classList.add('pressed');
            }
        };

        const stopMove = (e) => {
            if (e.cancelable) e.preventDefault();

            if (playerSide === 'left') {
                this.paddleSpeed.left = 0;
                this.buttons.p1Up.classList.remove('pressed');
                this.buttons.p1Down.classList.remove('pressed');
            } else {
                this.paddleSpeed.right = 0;
                this.buttons.p2Up.classList.remove('pressed');
                this.buttons.p2Down.classList.remove('pressed');
            }
        };

        element.addEventListener('mousedown', startMove);
        element.addEventListener('touchstart', startMove, { passive: false });

        element.addEventListener('mouseup', stopMove);
        element.addEventListener('touchend', stopMove);
        element.addEventListener('touchcancel', stopMove);
    }

    addPaddleListeners() {
        this.addSinglePaddleListener(this.buttons.p1Up, 'left', -1);
        this.addSinglePaddleListener(this.buttons.p1Down, 'left', 1);
        this.addSinglePaddleListener(this.buttons.p2Up, 'right', -1);
        this.addSinglePaddleListener(this.buttons.p2Down, 'right', 1);

        if (this.touchZones.p1Up) this.addSinglePaddleListener(this.touchZones.p1Up, 'left', 1);
        if (this.touchZones.p1Down) this.addSinglePaddleListener(this.touchZones.p1Down, 'left', -1);
        if (this.touchZones.p2Up) this.addSinglePaddleListener(this.touchZones.p2Up, 'right', -1);
        if (this.touchZones.p2Down) this.addSinglePaddleListener(this.touchZones.p2Down, 'right', 1);
    }
}