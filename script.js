const noBtn = document.getElementById("noBtn");
const music = document.getElementById("bgMusic");
const flowerField = document.getElementById("flower-field");
let musicPlaying = false;

/* 🌼 Flower symbols */
const flowerSymbols = ["✿", "❀", "❁", "🌼", "🌿"];

/* 🌿 Generate random flowers */
function generateFlowers(count = 14) {
  for (let i = 0; i < count; i++) {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.textContent =
      flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)];

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.top = Math.random() * 100 + "vh";
    flower.style.fontSize = 20 + Math.random() * 30 + "px";
    flower.style.animationDuration = 6 + Math.random() * 6 + "s";
    flower.style.opacity = 0.4 + Math.random() * 0.4;

    flowerField.appendChild(flower);
  }
}

/* Navigation */
function nextScreen() {
  document.getElementById("screen1").classList.add("hidden");
  document.getElementById("screen2").classList.remove("hidden");
}

/* YES logic */
function sayYes() {
  document.getElementById("screen2").classList.add("hidden");
  document.getElementById("screen3").classList.remove("hidden");

  playMusic();
  startHearts();
}

/* Music fade-in */
function playMusic() {
  music.volume = 0;
  music.play();
  musicPlaying = true;

  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 0.5) {
      vol += 0.01;
      music.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 100);
}

/* Toggle mute */
function toggleMusic() {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    document.querySelector(".mute").textContent = "🔈 Unmute";
  } else {
    music.play();
    musicPlaying = true;
    document.querySelector(".mute").textContent = "🔊 Mute";
  }
}

/* No button dodge */
noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

function moveButton() {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* Hearts */
function startHearts() {
  setInterval(createHeart, 400);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 2 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

/* INIT */
generateFlowers();
