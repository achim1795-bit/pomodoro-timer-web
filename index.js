const savedMinutes = Number(localStorage.getItem("pomodoroMinutes")) || 25;
const INITIAL_SECONDS = savedMinutes * 60;

const timeEl = document.getElementById("time");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const settingsBtn = document.getElementById("settings");

let remaining = INITIAL_SECONDS;
let timerId = null;

render();

function render() {
  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");
  timeEl.textContent = `${m}:${s}`;
}

function startTimer() {
  if (timerId !== null || remaining <= 0) return;
  timerId = setInterval(() => {
    remaining--;
    render();
    if (remaining <= 0) stopTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  stopTimer();
  remaining = INITIAL_SECONDS;
  render();
}

startBtn.onclick = startTimer;
stopBtn.onclick = stopTimer;
resetBtn.onclick = resetTimer;

settingsBtn.onclick = () => {
  location.href = "settion.html";
};
