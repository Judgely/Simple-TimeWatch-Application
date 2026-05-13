// ── DOM references ──────────────────────────────────────────────
const display    = document.getElementById('display');
const statusDot  = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const btnStart   = document.getElementById('btnStart');
const btnPause   = document.getElementById('btnPause');
const btnReset   = document.getElementById('btnReset');

// ── State ───────────────────────────────────────────────────────
let rafId       = null;   // requestAnimationFrame id
let startedAt   = null;   // Date.now() when last resumed
let accumulated = 0;      // total ms elapsed before last pause
let running     = false;

// ── Helpers ─────────────────────────────────────────────────────
function pad(n) {
  return n < 10 ? '0' + n : String(n);
}

function msToDisplay(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function setStatus(newState) {
  display.className    = `display ${newState}`;
  statusDot.className  = `status-dot ${newState}`;
  statusText.className = `status-text ${newState}`;
  statusText.textContent = newState === 'reset' ? 'READY' : newState.toUpperCase();
}

// ── Tick ────────────────────────────────────────────────────────
function tick() {
  const elapsed = accumulated + (Date.now() - startedAt);
  display.textContent = msToDisplay(elapsed);
  rafId = requestAnimationFrame(tick);
}

// ── Core actions ────────────────────────────────────────────────
function startTimer() {
  if (running) return;
  running   = true;
  startedAt = Date.now();
  tick();
  setStatus('running');
}

function pauseTimer() {
  if (!running) return;
  running = false;
  cancelAnimationFrame(rafId);
  rafId = null;
  accumulated += Date.now() - startedAt;
  startedAt = null;
  setStatus('paused');
}

function resetTimer() {
  running = false;
  cancelAnimationFrame(rafId);
  rafId       = null;
  accumulated = 0;
  startedAt   = null;
  display.textContent = '00:00:00';
  setStatus('reset');
}

// ── Button listeners ─────────────────────────────────────────────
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

// ── Mouse hover effects ──────────────────────────────────────────
[btnStart, btnPause, btnReset].forEach(function (btn) {
  btn.addEventListener('mouseover', function () { this.style.letterSpacing = '.3em'; });
  btn.addEventListener('mouseout',  function () { this.style.letterSpacing = '.22em'; });
});

// ── Initial render ───────────────────────────────────────────────
display.textContent = '00:00:00';
setStatus('reset');
