# 🏓 2-Player Pong Game

A simple **2-player Pong game** built using **HTML, CSS, and JavaScript** with the **HTML Canvas API**.

Two players compete locally by controlling paddles and trying to score points.  
The first player to reach **21 points** wins.

---

## 🎮 Controls

**Player 1 (Left Paddle)**
- `W` – Move Up
- `S` – Move Down

**Player 2 (Right Paddle)**
- `↑` – Move Up
- `↓` – Move Down

---

## ✨ Features

- Local 2-player gameplay
- Easy, Medium, and Hard difficulty modes
- Realistic ball physics with angle-based paddle collisions
- Ball resets from the center after every point
- Serve direction goes toward the player who lost the point
- Game starts paused
- **Start Match** and **Replay** buttons
- Match ends at 21 points
- No external libraries required

---

## 🧠 How It Works

- The game is rendered using the **HTML `<canvas>` element**
- A continuous game loop is handled with `requestAnimationFrame`
- Keyboard input controls paddle movement
- Collision physics calculate realistic bounce angles
- Game state is managed using simple flags (paused, running, game over)

---

## 📁 Project Structure

