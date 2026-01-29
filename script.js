// get canvas
let canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");

// scores
let p1Score = 0;
let p2Score = 0;
let gameStarted = false;
let lastScorer = null;



// game state
let gameOver = false;

// paddles
let paddleWidth = 12;
let paddleHeight = 90;

let leftPaddleX = 20;
let leftPaddleY = 155;

let rightPaddleX = 768;
let rightPaddleY = 155;

// ball
let ballX = 400;
let ballY = 200;
let ballRadius = 9;

let ballSpeed = 5;
let ballDX = 0;
let ballDY = 0;

// keys
let wPressed = false;
let sPressed = false;
let upPressed = false;
let downPressed = false;

// difficulty
let difficulty = document.getElementById("difficulty");

// key events
document.addEventListener("keydown", function (e) {
  if (e.key === "w" || e.key === "W") wPressed = true;
  if (e.key === "s" || e.key === "S") sPressed = true;
  if (e.key === "ArrowUp") upPressed = true;
  if (e.key === "ArrowDown") downPressed = true;
});

document.addEventListener("keyup", function (e) {
  if (e.key === "w" || e.key === "W") wPressed = false;
  if (e.key === "s" || e.key === "S") sPressed = false;
  if (e.key === "ArrowUp") upPressed = false;
  if (e.key === "ArrowDown") downPressed = false;
});

// difficulty change resets game
difficulty.addEventListener("change", function () {
  restartGame();
  difficulty.blur(); // <-- THIS IS THE FIX
});


// replay button
document.getElementById("replayBtn").addEventListener("click", restartGame);

let startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {
  if (!gameStarted) {
    gameStarted = true;
    resetBall();
  }
});


// reset ball
function resetBall() {
  let mode = difficulty.value;

  if (mode === "easy") ballSpeed = 4;
  else if (mode === "hard") ballSpeed = 8;
  else ballSpeed = 6;

  // always start from center
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;

  // small random angle
  let angle = Math.random() * Math.PI / 3 - Math.PI / 6;

  // decide direction based on who LOST the point
  if (lastScorer === "p1") {
    // Player 2 lost → send ball RIGHT
    ballDX = Math.cos(angle) * ballSpeed;
  }
  else if (lastScorer === "p2") {
    // Player 1 lost → send ball LEFT
    ballDX = -Math.cos(angle) * ballSpeed;
  }
  else {
    // first serve
    let dir = Math.random() > 0.5 ? 1 : -1;
    ballDX = dir * Math.cos(angle) * ballSpeed;
  }

  ballDY = Math.sin(angle) * ballSpeed;
}


// restart everything
function restartGame() {
  p1Score = 0;
  p2Score = 0;
  gameOver = false;
  gameStarted = false;
  lastScorer = null;

  document.getElementById("p1Score").innerText = 0;
  document.getElementById("p2Score").innerText = 0;
  document.getElementById("winner").innerText = "";

  // center the ball but do NOT move it
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;
  ballDX = 0;
  ballDY = 0;

  // reset paddles to center
  leftPaddleY = (canvas.height - paddleHeight) / 2;
  rightPaddleY = (canvas.height - paddleHeight) / 2;

}


// draw paddle
function drawPaddle(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, paddleWidth, paddleHeight);
}

// draw ball
function drawBall() {
  ctx.beginPath();
  ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
}

// game loop
function update() {
  if (gameOver) {
  return;
}


  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // move paddles
  if (wPressed && leftPaddleY > 0) leftPaddleY -= 6;
  if (sPressed && leftPaddleY + paddleHeight < canvas.height)
    leftPaddleY += 6;

  if (upPressed && rightPaddleY > 0) rightPaddleY -= 6;
  if (downPressed && rightPaddleY + paddleHeight < canvas.height)
    rightPaddleY += 6;

  // move ball
  ballX += ballDX;
  ballY += ballDY;

  // SCORE CHECK
  if (ballX - ballRadius <= 0) {
  p2Score++;
  lastScorer = "p2"; // Player 2 scored
  document.getElementById("p2Score").innerText = p2Score;

  if (p2Score === 21) {
    gameOver = true;
    document.getElementById("winner").innerText = "Player 2 Wins!";
  }

  resetBall();
}
else if (ballX + ballRadius >= canvas.width) {
  p1Score++;
  lastScorer = "p1"; // Player 1 scored
  document.getElementById("p1Score").innerText = p1Score;

  if (p1Score === 21) {
    gameOver = true;
    document.getElementById("winner").innerText = "Player 1 Wins!";
  }

  resetBall();

}

  else {
    // wall collision
    if (ballY - ballRadius <= 0 || ballY + ballRadius >= canvas.height) {
      ballDY = -ballDY;
    }

    // LEFT paddle collision (IMPROVED PHYSICS)
    if (
      ballX - ballRadius <= leftPaddleX + paddleWidth &&
      ballX > leftPaddleX &&
      ballY >= leftPaddleY &&
      ballY <= leftPaddleY + paddleHeight
    ) {
      ballX = leftPaddleX + paddleWidth + ballRadius;

      let hitPos = (ballY - leftPaddleY) / paddleHeight;
      let angle = (hitPos - 0.5) * Math.PI / 2;

      ballSpeed += 0.2;
      ballDX = Math.cos(angle) * ballSpeed;
      ballDY = Math.sin(angle) * ballSpeed;
    }

    // RIGHT paddle collision (IMPROVED PHYSICS)
    if (
      ballX + ballRadius >= rightPaddleX &&
      ballX < rightPaddleX + paddleWidth &&
      ballY >= rightPaddleY &&
      ballY <= rightPaddleY + paddleHeight
    ) {
      ballX = rightPaddleX - ballRadius;

      let hitPos = (ballY - rightPaddleY) / paddleHeight;
      let angle = (hitPos - 0.5) * Math.PI / 2;

      ballSpeed += 0.2;
      ballDX = -Math.cos(angle) * ballSpeed;
      ballDY = Math.sin(angle) * ballSpeed;
    }
  }

  // draw
  drawPaddle(leftPaddleX, leftPaddleY, "red");
  drawPaddle(rightPaddleX, rightPaddleY, "cyan");
  drawBall();

  requestAnimationFrame(update);
}

// start game
// place ball in center but don't start the game
ballX = canvas.width / 2;
ballY = canvas.height / 2;
ballDX = 0;
ballDY = 0;

// start the loop in paused mode
update();

