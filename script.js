let score = 0;
let timeLeft = 60;
let timer;
const popSound = document.getElementById("pop-sound");

// START GAME
document.getElementById("start-btn").onclick = () => {
  document.getElementById("start-screen").classList.remove("active");
  document.getElementById("scoreboard").classList.remove("hidden");

  startTimer();
  spawnBalloons();
};

// TIMER
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;

    if (timeLeft <= 0) endGame();
  }, 1000);
}

// BALLOON SPAWN
function spawnBalloons() {
  setInterval(() => {
    const balloon = document.createElement("div");

    // 15% chance bomb
    const isBomb = Math.random() < 0.15;

    if (isBomb) {
      balloon.classList.add("bomb");
    } else {
      balloon.classList.add("balloon");

      // Random color
      const color = `hsl(${Math.random() * 360}, 80%, 60%)`;
      balloon.style.background = color;
      balloon.style.setProperty("--balloon-color", color);
    }

    balloon.style.left = Math.random() * 90 + "%";
    balloon.style.bottom = "-80px";

    document.getElementById("balloon-container").appendChild(balloon);

    balloon.onclick = () => {
      const rect = balloon.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      if (isBomb) {
        score -= 5;
        createParticles(x, y, "red");
      } else {
        score++;
        popSound.currentTime = 0;
        popSound.play();

        const color = balloon.style.getPropertyValue("--balloon-color");
        createParticles(x, y, color);
      }

      document.getElementById("score").textContent = score;
      balloon.remove();
    };

  }, 900);
}

// PARTICLES
function createParticles(x, y, color) {
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = color;

    document.body.appendChild(p);

    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 70 + 30;

    setTimeout(() => {
      p.style.transform = `translate(${Math.cos(angle) * dist}px, ${
        Math.sin(angle) * dist
      }px) scale(0)`;
      p.style.opacity = 0;
    }, 10);

    setTimeout(() => p.remove(), 600);
  }
}

// END GAME
function endGame() {
  clearInterval(timer);

  document.getElementById("final-score").textContent = score;
  document.getElementById("end-screen").classList.add("active");
  document.getElementById("scoreboard").classList.add("hidden");
}

// PLAY AGAIN
document.getElementById("play-again").onclick = () => {
  location.reload();
};
