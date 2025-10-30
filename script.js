const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");


const box = 20;
let canvasSize = Math.min(window.innerWidth * 0.9, 400);
canvas.width = canvas.height = Math.floor(canvasSize / box) * box;

let snake = [{ x: 5 * box, y: 5 * box }];
let direction = "RIGHT";

let food = {
  x: Math.floor(Math.random() * (canvas.width / box)) * box,
  y: Math.floor(Math.random() * (canvas.height / box)) * box
};

let score = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

document.getElementById("up").onclick = () => { if (direction !== "DOWN") direction = "UP"; };
document.getElementById("down").onclick = () => { if (direction !== "UP") direction = "DOWN"; };
document.getElementById("left").onclick = () => { if (direction !== "RIGHT") direction = "LEFT"; };
document.getElementById("right").onclick = () => { if (direction !== "LEFT") direction = "RIGHT"; };

function draw() {
  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff3333";
  ctx.fillRect(food.x, food.y, box, box);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#00ff66" : "#00cc55";
    ctx.fillRect(snake[i].x, snake[i].y, box - 1, box - 1);
  }

  let head = { ...snake[0] };
  if (direction === "UP") head.y -= box;
  if (direction === "DOWN") head.y += box;
  if (direction === "LEFT") head.x -= box;
  if (direction === "RIGHT") head.x += box;

  if (head.x === food.x && head.y === food.y) {
    score++;
    food = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
  } else {
    snake.pop();
  }

  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height ||
    snake.some(segment => segment.x === head.x && segment.y === head.y)
  ) {
    clearInterval(game);
    alert(`Игра окончена! Ваш счёт: ${score}`);
    document.location.reload();
  }

  snake.unshift(head);

  ctx.fillStyle = "#fff";
  ctx.font = "16px Arial";
  ctx.fillText(`Счёт: ${score}`, 5, 20);
}

let game = setInterval(draw, 120);

