const STORAGE_KEY = "pomodoroMinutes";
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;
const DEFAULT_MINUTES = 25;

const input = document.getElementById("minutes");
const doneBtn = document.querySelector(".btn-done");

function isValid(value) {
  if (value === "") return false;
  const n = Number(value);
  return Number.isInteger(n) && n >= MIN_MINUTES && n <= MAX_MINUTES;
}

function updateButton() {
  doneBtn.disabled = !isValid(input.value);
}

function saveSettings() {
  if (!isValid(input.value)) return;
  localStorage.setItem(STORAGE_KEY, input.value);
  location.href = "index.html";
}

input.max = MAX_MINUTES;
input.value = localStorage.getItem(STORAGE_KEY) || DEFAULT_MINUTES;
input.oninput = updateButton;
doneBtn.onclick = saveSettings;
updateButton();
