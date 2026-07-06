// Full list of 100 reasons
const compliments = [
  "I love you for never giving up on me, Boipelo.",
  "I love you for always trying your best, Boipelo.",
  "I love you for taking care of the people you love, Boipelo.",
  "I love you for your beautiful smile, Boipelo.",
  "I love you for your kindness, Boipelo.",
  "I love you for your patience, Boipelo.",
  "I love you for your laughter, Boipelo.",
  "I love you for your hugs, Boipelo.",
  "I love you for your honesty, Boipelo.",
  "I love you for your strength, Boipelo.",
  "I love you for your creativity, Boipelo.",
  "I love you for your loyalty, Boipelo.",
  "I love you for your warmth, Boipelo.",
  "I love you for your courage, Boipelo.",
  "I love you for your love of life, Boipelo.",
  "I love you for your intelligence, Boipelo.",
  "I love you for your support, Boipelo.",
  "I love you for your generosity, Boipelo.",
  "I love you for your compassion, Boipelo.",
  "I love you for your beauty, Boipelo.",
  "I love you for your determination, Boipelo.",
  "I love you for your playfulness, Boipelo.",
  "I love you for your caring nature, Boipelo.",
  "I love you for your adventurous spirit, Boipelo.",
  "I love you for your gentle heart, Boipelo.",
  "I love you for your wisdom, Boipelo.",
  "I love you for your faith in me, Boipelo.",
  "I love you for your kindness to strangers, Boipelo.",
  "I love you for your love of family, Boipelo.",
  "I love you for your sense of humor, Boipelo.",
  "I love you for your honesty in tough times, Boipelo.",
  "I love you for your ability to forgive, Boipelo.",
  "I love you for your resilience, Boipelo.",
  "I love you for your tenderness, Boipelo.",
  "I love you for your passion, Boipelo.",
  "I love you for your openness, Boipelo.",
  "I love you for your trust, Boipelo.",
  "I love you for your loyalty to us, Boipelo.",
  "I love you for your patience with me, Boipelo.",
  "I love you for your love of music, Boipelo.",
  "I love you for your love of nature, Boipelo.",
  "I love you for your love of adventure, Boipelo.",
  "I love you for your love of learning, Boipelo.",
  "I love you for your love of art, Boipelo.",
  "I love you for your love of peace, Boipelo.",
  "I love you for your love of joy, Boipelo.",
  "I love you for your love of kindness, Boipelo.",
  "I love you for your love of laughter, Boipelo.",
  "I love you for your love of honesty, Boipelo.",
  "I love you for your love of strength, Boipelo.",
  "I love you for your love of creativity, Boipelo.",
  "I love you for your love of loyalty, Boipelo.",
  "I love you for your love of warmth, Boipelo.",
  "I love you for your love of courage, Boipelo.",
  "I love you for your love of life, Boipelo.",
  "I love you for your love of intelligence, Boipelo.",
  "I love you for your love of support, Boipelo.",
  "I love you for your love of generosity, Boipelo.",
  "I love you for your love of compassion, Boipelo.",
  "I love you for your love of beauty, Boipelo.",
  "I love you for your love of determination, Boipelo.",
  "I love you for your love of playfulness, Boipelo.",
  "I love you for your love of caring, Boipelo.",
  "I love you for your love of adventure, Boipelo.",
  "I love you for your love of tenderness, Boipelo.",
  "I love you for your love of wisdom, Boipelo.",
  "I love you for your love of faith, Boipelo.",
  "I love you for your love of forgiveness, Boipelo.",
  "I love you for your love of resilience, Boipelo.",
  "I love you for your love of passion, Boipelo.",
  "I love you for your love of openness, Boipelo.",
  "I love you for your love of trust, Boipelo.",
  "I love you for your love of loyalty, Boipelo.",
  "I love you for your love of patience, Boipelo.",
  "I love you for your love of family, Boipelo.",
  "I love you for your love of friends, Boipelo.",
  "I love you for your love of children, Boipelo.",
  "I love you for your love of animals, Boipelo.",
  "I love you for your love of helping, Boipelo.",
  "I love you for your love of giving, Boipelo.",
  "I love you for your love of sharing, Boipelo.",
  "I love you for your love of caring, Boipelo.",
  "I love you for your love of protecting, Boipelo.",
  "I love you for your love of guiding, Boipelo.",
  "I love you for your love of teaching, Boipelo.",
  "I love you for your love of inspiring, Boipelo.",
  "I love you for your love of supporting, Boipelo.",
  "I love you for your love of encouraging, Boipelo.",
  "I love you for your love of motivating, Boipelo.",
  "I love you for your love of comforting, Boipelo.",
  "I love you for your love of healing, Boipelo.",
  "I love you for your love of protecting me, Boipelo.",
  "I love you for your love of guiding me, Boipelo.",
  "I love you for your love of teaching me, Boipelo.",
  "I love you for your love of inspiring me, Boipelo.",
  "I love you for your love of supporting me, Boipelo.",
  "I love you for your love of encouraging me, Boipelo.",
  "I love you for your love of motivating me, Boipelo.",
  "I love you for your love of comforting me, Boipelo.",
  "I love you for your love of healing me, Boipelo.",
  "I love you for being my gorgeous queen, Boipelo."
];

let unlockedCount = 0;
let usedReasons = new Set();
let fallSpeed = 10000; // keep slow pace

function spawnKitty() {
  const kitty = document.createElement("img");
  kitty.className = "hello-kitty";
  kitty.src = "images/hello-kitty.png";
  kitty.alt = "Hello Kitty";

  const gameArea = document.getElementById("game-area");
  const rect = gameArea.getBoundingClientRect();

  kitty.style.left = Math.random() * (window.innerWidth - 120) + "px";
  kitty.style.top = rect.bottom + "px";
  kitty.style.width = "120px";   // bigger size
  kitty.style.height = "120px";
  kitty.style.animationDuration = fallSpeed / 1000 + "s";

  document.getElementById("game").appendChild(kitty);

  // Support both desktop click and mobile tap
  kitty.addEventListener("click", () => unlockReason(kitty));
  kitty.addEventListener("touchstart", () => unlockReason(kitty));

  setTimeout(() => kitty.remove(), fallSpeed);
}

function unlockReason(kitty) {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * compliments.length);
  } while (usedReasons.has(randomIndex) && usedReasons.size < compliments.length);

  usedReasons.add(randomIndex);
  const reason = compliments[randomIndex];

  unlockedCount++;
  document.getElementById("progress").textContent = `Unlocked: ${unlockedCount} / 100`;

  // show popup reason
  const popup = document.createElement("div");
  popup.id = "popup-reason";
  popup.textContent = reason;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 2000);

  // pop/explode effect
  kitty.style.animation = "popExplode 0.5s forwards";
  setTimeout(() => kitty.remove(), 500);

  if (unlockedCount >= 100) {
    triggerCelebration();
  }
}

// Keep spawning Hello Kitty icons
setInterval(spawnKitty, 3000);

function triggerCelebration() {
  document.getElementById("celebration").classList.remove("hidden");
  launchFireworks();
}

// Fireworks effect
function launchFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];

  function createParticle() {
    const x = Math.random() * canvas.width;
    const y = canvas.height;
    const speed = Math.random() * 5 + 2;
    const angle = Math.random() * Math.PI * 2;
    const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    particles.push({x, y, speed, angle, color});
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      if (p.y < 0 || p.x < 0 || p.x > canvas.width) {
        particles.splice(i, 1);
      }
    });
  }

  setInterval(() => {
    for (let i = 0; i < 10; i++) createParticle();
    drawParticles();
  }, 100);
}

// Page navigation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

// Lightbox effect for gallery
document.querySelectorAll('.gallery-container img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(0,0,0,0.8)';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = 1000;

    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.style.maxWidth = '90%';
    bigImg.style.maxHeight = '90%';
    bigImg.style.borderRadius = '12px';
    bigImg.style.boxShadow = '0 0 30px #fff';
    bigImg.style.animation = 'zoomIn 0.5s ease';

    overlay.appendChild(bigImg);
    document.body.appendChild(overlay);

    // Close when tapping anywhere
    overlay.addEventListener('click', () => overlay.remove());
  });
});
