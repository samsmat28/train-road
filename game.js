const train = document.querySelector("#train");
const status = document.querySelector("#status");
const slowerButton = document.querySelector("#slower");
const fasterButton = document.querySelector("#faster");
const toggleButton = document.querySelector("#toggle");
const reverseButton = document.querySelector("#reverse");

let position = 8;
let speed = 1;
let direction = 1;
let playing = true;
let previousTime = 0;

function updateStatus() {
  const directionText = direction > 0 ? "вправо" : "влево";
  status.textContent = `Скорость: ${speed} · Направление: ${directionText}`;
}

function animate(time) {
  if (playing && previousTime) {
    const elapsed = Math.min((time - previousTime) / 1000, 0.05);
    const sceneWidth = train.parentElement.clientWidth;
    const trainWidth = train.offsetWidth;
    const maxPosition = Math.max(0, 100 - (trainWidth / sceneWidth) * 100);

    position += direction * speed * elapsed * 8;

    if (position >= maxPosition) {
      position = maxPosition;
      direction = -1;
      updateStatus();
    } else if (position <= 0) {
      position = 0;
      direction = 1;
      updateStatus();
    }

    train.style.left = `${position}%`;
    train.style.transform = direction < 0 ? "scaleX(-1)" : "scaleX(1)";
  }

  previousTime = time;
  requestAnimationFrame(animate);
}

slowerButton.addEventListener("click", () => {
  speed = Math.max(0, speed - 1);
  updateStatus();
});

fasterButton.addEventListener("click", () => {
  speed = Math.min(5, speed + 1);
  updateStatus();
});

toggleButton.addEventListener("click", () => {
  playing = !playing;
  toggleButton.textContent = playing ? "⏸ Пауза" : "▶ Продолжить";
});

reverseButton.addEventListener("click", () => {
  direction *= -1;
  updateStatus();
});

updateStatus();
requestAnimationFrame(animate);
