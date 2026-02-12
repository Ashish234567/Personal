const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttons = document.getElementById("buttons");
const hint = document.getElementById("hint");
const heartRain = document.querySelector(".heart-rain");
const proposalCard = document.getElementById("proposalCard");
const yesCard = document.getElementById("yesCard");

let noAttempts = 0;

function spawnHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = ["❤", "💖", "💕", "💘", "💗"][Math.floor(Math.random() * 5)];

  const size = Math.random() * 16 + 14;
  heart.style.fontSize = `${size}px`;
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${Math.random() * 3 + 4}s`;

  heartRain.appendChild(heart);
  setTimeout(() => heart.remove(), 7600);
}

function moveNoButton() {
  const area = buttons.getBoundingClientRect();
  const btnW = noBtn.offsetWidth;
  const btnH = noBtn.offsetHeight;

  const maxX = Math.max(area.width - btnW, 12);
  const maxY = Math.max(area.height - btnH, 12);

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.classList.add("runaway");
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noAttempts += 1;

  if (noAttempts < 3) {
    hint.textContent = "Are you sure? Try once more...";
  } else if (noAttempts < 6) {
    hint.textContent = "No button is feeling shy today 😅";
  } else {
    hint.textContent = "Destiny says: click Yes 💞";
  }
}

function celebrateYes() {
  hint.textContent = "I am Always With you Forever 💖";
  proposalCard.classList.add("hidden-card");
  yesCard.classList.remove("hidden-card");
  yesCard.classList.add("show-card");
  yesCard.setAttribute("aria-hidden", "false");

  for (let i = 0; i < 36; i += 1) {
    setTimeout(spawnHeart, i * 80);
  }
}

setInterval(spawnHeart, 340);

yesBtn.addEventListener("click", celebrateYes);
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);
