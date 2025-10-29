let randomNumber;
let attempts;
const maxAttempts = 10;

function startGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("message").textContent = "Start guessing...";
  document.getElementById("message").classList.remove("show");
  document.getElementById("attempts").textContent = attempts;
  document.getElementById("guessInput").value = "";
  document.getElementById("guessBtn").disabled = false;
  clearConfetti();
}

// Check guess
function checkGuess() {
  const guessInput = document.getElementById("guessInput");
  const guess = parseInt(guessInput.value);
  const messageEl = document.getElementById("message");

  if (isNaN(guess) || guess < 1 || guess > 100) {
    messageEl.textContent = "⚠️ Enter a number between 1 and 100!";
    showMessage();
    return;
  }

  attempts++;
  document.getElementById("attempts").textContent = attempts;

  if (guess === randomNumber) {
    messageEl.textContent = `🎉 Correct! The number was ${randomNumber}. You guessed it in ${attempts} tries.`;
    document.getElementById("guessBtn").disabled = true;
    showMessage();
    launchConfetti();
  } else if (attempts >= maxAttempts) {
    messageEl.textContent = `💀 Game Over! The number was ${randomNumber}.`;
    document.getElementById("guessBtn").disabled = true;
    showMessage();
  } else if (guess < randomNumber) {
    messageEl.textContent = "📉 Too Low! Try again.";
    showMessage();
    guessInput.classList.add("shake");
    setTimeout(() => guessInput.classList.remove("shake"), 300);
  } else {
    messageEl.textContent = "📈 Too High! Try again.";
    showMessage();
    guessInput.classList.add("shake");
    setTimeout(() => guessInput.classList.remove("shake"), 300);
  }
}

function showMessage() {
  const messageEl = document.getElementById("message");
  messageEl.classList.remove("show");
  setTimeout(() => messageEl.classList.add("show"), 50);
}

function resetGame() {
  startGame();
}

// 🎉 Confetti Effect
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
let confettiPieces = [];

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti() {
  confettiPieces = [];
  for (let i = 0; i < 150; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      size: Math.random() * 8 + 4,
      speed: Math.random() * 3 + 2
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    p.y += p.speed;
    if (p.y > confettiCanvas.height) {
      p.y = -10;
      p.x = Math.random() * confettiCanvas.width;
    }
  });
  requestAnimationFrame(animateConfetti);
}

function clearConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = [];
}

window.onload = startGame;
