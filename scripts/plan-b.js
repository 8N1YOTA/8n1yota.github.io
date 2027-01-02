// The hidden page is the same HTML as the home page, restyled by retro.css
// while <html> has the "retro" class. Only the counter (#plan-b) is extra markup.
const htmlEl = document.documentElement;

// Visitor counter: Abacus (https://abacus.jasoncameron.dev), a free counter API.
// "hit" adds one and returns the new count; "get" only reads it (used when this tab
// has already been counted).
const COUNTER_URL = "https://abacus.jasoncameron.dev";
const COUNTER_PATH = "8n1yota/dym2026-secret";
const COUNTED_KEY = "8n1yota-counted";
const DIGITS = 6;
let counterLoaded = false;

function renderDigits(text) {
  const box = document.getElementById("counter-digits");
  if (!box) return;
  [...box.children].forEach((el, i) => {
    el.textContent = text[i] ?? "-";
  });
}

function nextKiriban(n) {
  const step = n < 1000 ? 100 : n < 10000 ? 1000 : 10000;
  return (Math.floor(n / step) + 1) * step;
}

function isKiriban(n) {
  if (n < 100) return false;
  const s = String(n);
  return /^\d0+$/.test(s) || /^(\d)\1+$/.test(s);
}

async function loadCounter() {
  if (counterLoaded) return;
  counterLoaded = true;
  const note = document.getElementById("counter-kiriban");
  let mode = "hit";
  try {
    if (mode === "hit" && sessionStorage.getItem(COUNTED_KEY)) mode = "get";
  } catch {}
  try {
    const res = await fetch(`${COUNTER_URL}/${mode}/${COUNTER_PATH}`, { cache: "no-store" });
    const n = res.ok ? Number((await res.json()).value) : NaN;
    if (!Number.isFinite(n)) throw new Error("bad count");
    if (mode === "hit") {
      try {
        sessionStorage.setItem(COUNTED_KEY, "1");
      } catch {}
    }
    renderDigits(String(n).padStart(DIGITS, "0").slice(-DIGITS));
    if (!note) return;
    if (isKiriban(n)) {
      note.innerHTML = "★ キリ番ゲット！ ★<br>おめでとうございます！";
    } else {
      const next = nextKiriban(n);
      note.innerHTML = `キリ番 ${String(next).padStart(DIGITS, "0")} まで<br>あと ${next - n} 人！`;
    }
  } catch {
    counterLoaded = false;
    renderDigits("");
    if (note) note.textContent = "カウンター休止中";
  }
}

function show(toB) {
  htmlEl.classList.toggle("retro", toB);
  window.scrollTo(0, 0);
  if (toB) loadCounter();
}

function bind(id, toB) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("click", (e) => {
    e.preventDefault();
    show(toB);
  });
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      show(toB);
    }
  });
}

bind("secret-o", true);
bind("secret-back", false);
bind("secret-exit", false);
