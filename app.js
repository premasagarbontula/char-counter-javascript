const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const startBtnEl = document.getElementById("startBtn");
const stopBtnEl = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let timer = null;
let totalSecs = 0;

function updateDisplay() {
  const hours = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;

  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(mins).padStart(2, "0");
  secondsEl.textContent = String(secs).padStart(2, "0");
}

function start() {
  if (timer) return;

  timer = setInterval(function () {
    totalSecs++;
    updateDisplay();
  }, 1000);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  totalSecs = 0;
  updateDisplay();
}

startBtnEl.addEventListener("click", start);
stopBtnEl.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

updateDisplay();
