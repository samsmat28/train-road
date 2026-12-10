const train = document.querySelector("#train");
const status = document.querySelector("#status");
const pauseButton = document.querySelector("#toggle");

let x = 8;
let y = 43;
let speed = 1;
let direction = 1;
let playing = true;
let lastTime = 0;

function showStatus() {
  const way = direction > 0 ? "вправо" : "влево";
  status.textContent = `Скорость: ${speed} · Направление: ${way}`;
}

function animate(time) {
  if (playing && lastTime) {
    const delta = Math.min((time - lastTime) / 1000, 0.05);
    const mapWidth = train.parentElement.clientWidth;
    const trainWidth = train.offsetWidth;
    const maxX = 100 - (trainWidth / mapWidth) * 100;

    x += direction * speed * delta * 7;

    if (x >= maxX) {
      x = maxX;
      direction = -1;
      showStatus();
    } else if (x <= 0) {
      x = 0;
      direction = 1;
      showStatus();
    }

    train.style.left = `${x}%`;
    train.style.top = `${y}%`;
    train.style.transform = direction < 0 ? "scaleX(-1)" : "scaleX(1)";
  }

  lastTime = time;
  requestAnimationFrame(animate);
}

document.querySelector("#slower").addEventListener("click", () => {
  speed = Math.max(0, speed - 1);
  showStatus();
});

document.querySelector("#faster").addEventListener("click", () => {
  speed = Math.min(5, speed + 1);
  showStatus();
});

pauseButton.addEventListener("click", () => {
  playing = !playing;
  pauseButton.textContent = playing ? "Ⅱ Пауза" : "▶ Продолжить";
});

document.querySelector("#reverse").addEventListener("click", () => {
  direction *= -1;
  showStatus();
});

showStatus();
requestAnimationFrame(animate);
