// ── DOM references ──────────────────────────────────────────────
const display    = document.getElementById('display');
const statusDot  = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const btnStart   = document.getElementById('btnStart');
const btnPause   = document.getElementById('btnPause');
const btnReset   = document.getElementById('btnReset');

// ── State ───────────────────────────────────────────────────────
let intervalId = null;
let seconds    = 0;
let state      = 'reset';   // 'reset' | 'running' | 'paused'

// ── Helpers ─────────────────────────────────────────────────────
function pad(n) {
  return String(n).padStart(2, '0');
}

function formatTime(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function setStatus(newState) {
  state = newState;

  // update display class for color / glow
  display.className = '';          // clear
  if (newState !== 'reset') display.classList.add(newState);

  // update dot & text
  statusDot.className  = `status-dot ${newState}`;
  statusText.className = `status-text ${newState}`;
  statusText.textContent = newState.toUpperCase();
}

// ── Core actions ────────────────────────────────────────────────
function startTimer() {
  if (state === 'running') return;       // already running – no-op

  intervalId = setInterval(function () {
    seconds++;
    display.textContent = formatTime(seconds);
  }, 1000);

  setStatus('running');
}

function pauseTimer() {
  if (state !== 'running') return;       // nothing to pause

  clearInterval(intervalId);
  intervalId = null;
  setStatus('paused');
}

function resetTimer() {
  clearInterval(intervalId);
  intervalId = null;
  seconds = 0;
  display.textContent = formatTime(0);
  setStatus('reset');
}

// ── Button event listeners ───────────────────────────────────────
btnStart.addEventListener('click', function () { startTimer(); });
btnPause.addEventListener('click', function () { pauseTimer(); });
btnReset.addEventListener('click', function () { resetTimer(); });

// ── Keyboard shortcuts ───────────────────────────────────────────
document.addEventListener('keydown', function (event) {
  const key = event.key.toLowerCase();
  if (key === 's') { startTimer(); }
  if (key === 'p') { pauseTimer(); }
  if (key === 'r') { resetTimer(); }
});

// ── Mouse hover effects (via JS addEventListener) ────────────────
// Start button
btnStart.addEventListener('mouseover', function () {
  this.style.letterSpacing = '.3em';
});
btnStart.addEventListener('mouseout', function () {
  this.style.letterSpacing = '.22em';
});

// Pause button
btnPause.addEventListener('mouseover', function () {
  this.style.letterSpacing = '.3em';
});
btnPause.addEventListener('mouseout', function () {
  this.style.letterSpacing = '.22em';
});

// Reset button
btnReset.addEventListener('mouseover', function () {
  this.style.letterSpacing = '.3em';
});
btnReset.addEventListener('mouseout', function () {
  this.style.letterSpacing = '.22em';
});

// ── Initial render ───────────────────────────────────────────────
display.textContent = formatTime(0);
