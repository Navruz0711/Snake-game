let canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");

const box = 20;
let snake = [{ x: 10 * box, y: 10 * box }];
let direction = null;
let food = randomFood();
let score = 0;
let gameInterval;
let userName = prompt("Ismingizni kiriting:");

document.getElementById("restartBtn").addEventListener("click", restartGame);
document.addEventListener("keydown", setDirection);

function randomFood() {
  return {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box
  };
}

function setDirection(e) {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Ilon
  for (let i = 0; i < snake.length; i++) {
    if (i === 0) {
      ctx.fillStyle = "#0f0";
      ctx.fillRect(snake[i].x, snake[i].y, box, box);

      // Ko‘zlar
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(snake[i].x + 5, snake[i].y + 5, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(snake[i].x + 15, snake[i].y + 5, 3, 0, Math.PI * 2);
      ctx.fill();

      // Og‘iz
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.moveTo(snake[i].x + 6, snake[i].y + 16);
      ctx.lineTo(snake[i].x + 14, snake[i].y + 16);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#0a0";
      ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }
  }

  // Ovqat (olma shakli)
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(food.x + box / 2, food.y + box / 2, box / 2 - 2, 0, Math.PI * 2);
  ctx.fill();

  // Novda
  ctx.strokeStyle = "green";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(food.x + box / 2, food.y + 4);
  ctx.lineTo(food.x + box / 2, food.y - 2);
  ctx.stroke();
  ctx.lineWidth = 1;

  // Harakat
  let head = { x: snake[0].x, y: snake[0].y };
  if (direction === "UP") head.y -= box;
  else if (direction === "DOWN") head.y += box;
  else if (direction === "LEFT") head.x -= box;
  else if (direction === "RIGHT") head.x += box;

  // Devordan o‘tish (wrap)
  if (head.x < 0) head.x = canvas.width - box;
  else if (head.x >= canvas.width) head.x = 0;
  if (head.y < 0) head.y = canvas.height - box;
  else if (head.y >= canvas.height) head.y = 0;

  // O‘ziga urildi
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      clearInterval(gameInterval);
      document.getElementById("gameOver").textContent = `${userName}, siz ${score} ball oldingiz!`;
      return;
    }
  }

  // Ovqat yedi
  if (head.x === food.x && head.y === food.y) {
    score++;
    food = randomFood();
    document.getElementById("score").textContent = "Ball: " + score;
  } else {
    snake.pop();
  }

  snake.unshift(head);
}

function restartGame() {
  snake = [{ x: 10 * box, y: 10 * box }];
  direction = null;
  food = randomFood();
  score = 0;
  document.getElementById("score").textContent = "Ball: 0";
  document.getElementById("gameOver").textContent = "";
  clearInterval(gameInterval);
  gameInterval = setInterval(draw, 100);
}

// Start
gameInterval = setInterval(draw, 100);
