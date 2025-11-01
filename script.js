const canvas = document.getElementById('balloons');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth;
canvas.height = innerHeight;

const colors = ['#ff6b81', '#f7b267', '#70d6ff', '#ff70a6', '#c77dff'];
const balloons = [];

for (let i = 0; i < 30; i++) {
  balloons.push({
    x: Math.random() * canvas.width,
    y: canvas.height + Math.random() * 200,
    size: Math.random() * 20 + 20,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: Math.random() * 1 + 0.5
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let b of balloons) {
    ctx.beginPath();
    ctx.ellipse(b.x, b.y, b.size * 0.6, b.size, 0, 0, Math.PI * 2);
    ctx.fillStyle = b.color;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(b.x, b.y + b.size);
    ctx.lineTo(b.x, b.y + b.size + 40);
    ctx.strokeStyle = b.color;
    ctx.stroke();

    b.y -= b.speed;
    if (b.y < -50) b.y = canvas.height + 50;
  }
  requestAnimationFrame(draw);
}

draw();