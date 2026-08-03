# Game Architecture & Refactoring Guide

## 1. Professional Development Practices
### Q: Do experienced developers split functionality into different files?
**Yes, absolutely.**
In professional game development (and software in general), we **never** keep everything in one file. We use the **Single Responsibility Principle (SRP)**:

*   **`Ball.js`** should only care about the ball (physics, drawing).
*   **`InputHandler.js`** should only care about key presses and touch events.
*   **`Game.js`** should only care about the high-level rules (score, win/loss tokens, game loop).

**Why?** 
1.  **Maintainability**: If the paddle logic breaks, you know exactly where to look (`Paddle.js`).
2.  **Scalability**: If you want to add a new enemy type, you just create `Enemy.js` without scrolling through 2000 lines of code.
3.  **Collaboration**: In a team, one person can work on the *Input* while another works on the *Physics* without causing merge conflicts.

---

## 2. Technology Stack Decisions
### Q: Is it a good idea to rebuild this in React?
**For Learning Game Dev Fundamentals: No.**
**For Building a Web Product: Yes.**

*   **Why No?** React is designed for managing DOM elements (HTML tags). A Canvas game is just pixels painting on a single screen 60 times a second. React doesn't "help" you inside the canvas; in fact, trying to force the high-speed game loop into React's state management (`useState`, `useEffect`) often adds unnecessary complexity and performance overhead for simple games.
*   **The Better Path:** Learn to structure **Vanilla JS** properly first (using Classes and ES6 Modules). That handles the "Architecture" part. Once you have a clean `Game` class, you can easily wrap it in a React component later if you want to build a "wrapper" around it (like typical web apps have).

### Q: How can I make my learning experience better?
1.  **Strict Architecture**: Move from "scripting" to "engineering". Follow the structure below.
2.  **Strict Typing**: Start using **JSDoc** comments or switch to **TypeScript**. Determining "does this function take a Number or a Vector?" prevents 50% of bugs. (e.g., `/** @type {number} */`)
3.  **Refactor Aggressively**: If a function is >20 lines, try to break it up.

---

## 3. The Complete Walkthrough: Proposed Architecture

To organize your code "completely right," we will move from a monolithic script to a **Modular Architecture**.

### New File Structure
Instead of one heavy file, your project will look like this:

```text
docs/
├── index.html          (Links to js/main.js)
├── js/
│   ├── main.js         (Entry Point: Just starts the game)
│   ├── Game.js         (The Engine: Manages the Loop, Score, and States)
│   ├── InputHandler.js (The Hands: Listens for Keyboard/Touch)
│   ├── entities/       (The Actors)
│   │   ├── Ball.js
│   │   └── Paddle.js
│   └── utils/          (The Helpers: Math, Colors)
```

### Component Breakdown

#### 1. `js/entities/Ball.js` & `Paddle.js`
*   **Content**: Contains the `Circle` (renamed to `Ball`) and `Paddle` classes.
*   **Change**: These classes will now `export default` themselves so other files can use them.
*   **Benefit**: You can easily tweak ball physics without accidentally breaking the paddle.

#### 2. `js/InputHandler.js`
*   **Content**: All the `addEventListener` logic (keydown, keyup, touchstart, touchend).
*   **Change**: Instead of setting `paddle.velocity` directly, this class will update its own state (e.g., `this.keys.w = true`).
*   **Benefit**: Decouples "Input" from "Action". You can swap keyboard for a gamepad later without changing the paddle code.

#### 3. `js/Game.js`
*   **Content**: The main class that sets up the canvas.
*   **Responsibilities**:
    *   Holds the **state** (`score`, `gameStarted`, `gameOver`).
    *   Owns the **instances** (`this.ball`, `this.leftPaddle`).
    *   Runs the **loop** (`update()`, `draw()`, `requestAnimationFrame`).
    *   Handles **collisions** (calling `checkPaddleCollision`).

#### 4. `js/main.js`
*   **Content**: The entry point.
*   **Code**:
    ```javascript
    import { Game } from './Game.js';
    
    // Logic to wait for page load
    window.addEventListener('load', () => {
        const game = new Game();
        game.init();
    });
    ```

---

## 4. Execution Plan
To apply this refactoring, follow these steps (or ask me to do them):

1.  **Create Directories**: Create `js/`, `js/entities/`, `js/utils/`.
2.  **Move Utils**: Move your existing utils to `js/utils/`.
3.  **Extract Classes**: Cut and paste `Circle` class to `Ball.js` and `Paddle` class to `Paddle.js`. Add `export default` to them.
4.  **Create Input Handler**: Extract the event listeners into `InputHandler.js`.
5.  **Create Game Class**: Create `Game.js` and move the `init`, `animate`, and `checkCollision` functions into it as methods.
6.  **Link Main**: Update `index.html` to point to `src="js/main.js"`.
