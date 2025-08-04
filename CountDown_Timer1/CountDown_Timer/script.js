const startBtn = document.getElementById('startBtn');
const targetInput = document.getElementById('targetTime');
const countdownDisplay = document.getElementById('countdownDisplay');
const message = document.getElementById('message');
const audio = document.getElementById('endingAudio');
let countdownInterval;

startBtn.addEventListener('click', () => {
  clearInterval(countdownInterval);
  const targetDate = new Date(targetInput.value);

  if (isNaN(targetDate.getTime())) {
    alert("Please select a valid date and time 💕");
    return;
  }

  countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    if (distance <= 0) {
      clearInterval(countdownInterval);
      countdownDisplay.textContent = "00 : 00 : 00 : 00";
      message.textContent = "💘 The Moment Has Arrived 💘";
      audio.play();
      triggerHearts();
    } else {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      countdownDisplay.textContent =
        `${String(days).padStart(2, '0')} : ${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;

      message.textContent = "";
    }
  }, 1000);
});

function triggerHearts() {
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${i * 0.2}s`;
    heart.textContent = "💗";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
}
