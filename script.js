const sections = document.querySelectorAll(".section");
const cards = document.querySelectorAll(".card");
let flipped = 0;

/* SLIDE SWITCH */
const music = document.getElementById("bgMusic");

function goTo(id) {
  sections.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  // Start music on first interaction
  if (music.paused) {
    music.play().catch(() => {});
  }

  if (id === "cards") revealCards();
}

/* CARD REVEAL */
function revealCards() {
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add("show");
    }, i * 400);
  });
}

/* CARD FLIP */
cards.forEach(card => {
  card.addEventListener("click", () => {
    if (card.classList.contains("flipped")) return;
    card.classList.add("flipped");
    flipped++;

    if (flipped === cards.length) {
      setTimeout(() => goTo("final"), 1200);
    }
  });
});

/* CANVAS SNOW — FINAL, WORKING */
const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");

let w, h;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const flakes = Array.from({ length: 120 }, () => ({
  x: Math.random() * w,
  y: Math.random() * h,
  r: Math.random() * 3 + 1,
  d: Math.random() * 1 + 0.5
}));

function drawSnow() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.beginPath();

  flakes.forEach(f => {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  });

  ctx.fill();
  updateSnow();
}

let angle = 0;
function updateSnow() {
  angle += 0.01;
  flakes.forEach(f => {
    f.y += f.d * 1.5;
    f.x += Math.sin(angle) * 0.5;

    if (f.y > h) {
      f.y = -5;
      f.x = Math.random() * w;
    }
  });
}

setInterval(drawSnow, 33);
