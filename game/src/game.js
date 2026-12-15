import { LEVELS, levelById } from "./levels.js";
import { renderScene } from "./scenes.js";
import { SoundBank } from "./audio.js";

const $ = (selector) => document.querySelector(selector);
const scenes = { left: $("#sceneLeft"), right: $("#sceneRight") };
const sound = new SoundBank();
const query = new URLSearchParams(location.search);

const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  campaignScore: 0,
  completed: new Set(),
  misses: 0,
  hints: 3,
  combo: 0,
  bestCombo: 0,
  elapsed: 0,
  startedAt: performance.now(),
  timerId: null,
  finished: false,
  aim: { side: "left", x: 400, y: 300 },
  shotMode: query.get("shot"),
};

function formatTime(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function currentLevel() {
  return LEVELS[state.levelIndex];
}

function remaining() {
  return currentLevel().differences.length - state.found.size;
}

function setToast(message, kind = "") {
  const toast = $("#toast");
  toast.textContent = message;
  toast.className = `toast ${kind}`.trim();
  $("#screenReaderStatus").textContent = message;
}

function buildLevelMap() {
  const map = $("#levelMap");
  map.replaceChildren();
  LEVELS.forEach((level, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-button";
    button.textContent = `${level.number}. ${level.title}`;
    button.dataset.index = String(index);
    button.addEventListener("click", () => startLevel(index));
    map.append(button);
  });
}

function renderLevelButtons() {
  document.querySelectorAll(".level-button").forEach((button, index) => {
    button.classList.toggle("active", index === state.levelIndex);
    button.classList.toggle("done", state.completed.has(LEVELS[index].id));
    button.setAttribute("aria-current", index === state.levelIndex ? "true" : "false");
  });
}

function markerElement(difference) {
  const marker = document.createElement("span");
  marker.className = "marker";
  marker.style.left = `${difference.x / 8}%`;
  marker.style.top = `${difference.y / 6}%`;
  marker.setAttribute("aria-hidden", "true");
  return marker;
}

function renderScenes() {
  const level = currentLevel();
  for (const side of ["left", "right"]) {
    scenes[side].innerHTML = renderScene(level, side);
    const aim = document.createElement("span");
    aim.className = "aim";
    aim.dataset.side = side;
    scenes[side].append(aim);
    for (const difference of level.differences) {
      if (state.found.has(difference.id)) scenes[side].append(markerElement(difference));
    }
  }
  positionAim();
}

function renderHud() {
  const level = currentLevel();
  $("#levelKicker").textContent = `Postcard ${level.number} of 4 · ${level.difficulty}`;
  $("#levelTitle").textContent = level.title;
  $("#levelSubtitle").textContent = level.subtitle;
  $("#remainingCount").textContent = String(remaining());
  $("#scoreValue").textContent = state.score.toLocaleString("en-US");
  $("#comboValue").textContent = state.combo > 1 ? `${state.combo}× combo — keep hunting!` : "Find one to start a combo";
  $("#timeValue").textContent = formatTime(state.elapsed);
  $("#parValue").textContent = `Par ${formatTime(level.parSeconds)}`;
  $("#missValue").textContent = String(state.misses);
  $("#hintCount").textContent = `${state.hints} left`;
  $("#hintButton").disabled = state.hints === 0 || state.finished || remaining() === 0;
  $("#campaignValue").textContent = `Campaign score ${state.campaignScore.toLocaleString("en-US")} · ${state.completed.size} of 4 postcards complete`;
  const dots = $("#progressDots");
  dots.replaceChildren();
  level.differences.forEach((difference) => {
    const dot = document.createElement("i");
    dot.className = state.found.has(difference.id) ? "found" : "";
    dots.append(dot);
  });
  renderLevelButtons();
}

function startTimer() {
  clearInterval(state.timerId);
  if (state.shotMode) return;
  state.startedAt = performance.now() - state.elapsed * 1000;
  state.timerId = setInterval(() => {
    if (!state.finished) {
      state.elapsed = (performance.now() - state.startedAt) / 1000;
      $("#timeValue").textContent = formatTime(state.elapsed);
    }
  }, 250);
}

function startLevel(index, options = {}) {
  state.levelIndex = (index + LEVELS.length) % LEVELS.length;
  state.found = new Set(options.found ?? []);
  state.score = options.score ?? 0;
  state.misses = options.misses ?? 0;
  state.hints = options.hints ?? 3;
  state.combo = options.combo ?? 0;
  state.bestCombo = state.combo;
  state.elapsed = options.elapsed ?? 0;
  state.finished = false;
  state.aim = { side: "left", x: 400, y: 300 };
  $("#completeCard").hidden = true;
  renderScenes();
  renderHud();
  startTimer();
  if (!options.quiet) {
    setToast(`${currentLevel().title}: ${remaining()} differences are hiding. Click either postcard.`);
  }
}

function sparkle(side, difference) {
  for (let i = 0; i < 5; i += 1) {
    const star = document.createElement("span");
    star.className = "sparkle";
    star.textContent = "✦";
    star.style.left = `${difference.x / 8 + (i - 2) * 2.4}%`;
    star.style.top = `${difference.y / 6 + (i % 2) * 2}%`;
    star.style.animationDelay = `${i * 55}ms`;
    scenes[side].append(star);
    setTimeout(() => star.remove(), 950);
  }
}

function starsForLevel() {
  const level = currentLevel();
  if (state.misses <= 1 && state.elapsed <= level.parSeconds) return 3;
  if (state.misses <= 4 && state.elapsed <= level.parSeconds * 1.6) return 2;
  return 1;
}

function finishLevel() {
  state.finished = true;
  clearInterval(state.timerId);
  const level = currentLevel();
  const timeBonus = Math.max(0, Math.round((level.parSeconds - state.elapsed) * 2));
  state.score += timeBonus;
  if (!state.completed.has(level.id)) {
    state.completed.add(level.id);
    state.campaignScore += state.score;
  }
  const stars = starsForLevel();
  $("#completeTitle").textContent = state.completed.size === LEVELS.length ? "Campaign complete!" : "Every difference found!";
  $("#stars").textContent = `${"★ ".repeat(stars)}${"☆ ".repeat(3 - stars)}`.trim();
  $("#stars").setAttribute("aria-label", `${stars} of 3 stars`);
  $("#completeSummary").textContent = `${level.title} solved in ${formatTime(state.elapsed)} with ${state.misses} misses, a best combo of ${state.bestCombo}× and ${timeBonus} time-bonus points. Score ${state.score.toLocaleString("en-US")}.`;
  $("#nextButton").textContent = state.levelIndex === LEVELS.length - 1 ? "Back to Harbor Dawn ↻" : "Next postcard →";
  $("#completeCard").hidden = false;
  setToast("Postcard complete — every hidden change is ringed in gold.", "good");
  sound.complete();
  renderHud();
}

function guess(side, x, y) {
  if (state.finished) return;
  const level = currentLevel();
  const hit = level.differences.find((difference) => {
    if (state.found.has(difference.id)) return false;
    return Math.hypot(difference.x - x, difference.y - y) <= difference.r;
  });
  if (!hit) {
    state.misses += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    for (const panel of [side]) {
      const ring = document.createElement("span");
      ring.className = "miss-ring";
      ring.style.left = `${x / 8}%`;
      ring.style.top = `${y / 6}%`;
      scenes[panel].append(ring);
      setTimeout(() => ring.remove(), 500);
    }
    setToast("Not there — the twins are identical at that spot. −25 points.", "bad");
    sound.missed();
    renderHud();
    return;
  }
  state.found.add(hit.id);
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = 100 + Math.min(100, (state.combo - 1) * 25);
  state.score += points;
  renderScenes();
  sparkle(side, hit);
  sound.found(state.combo);
  if (remaining() === 0) {
    renderHud();
    finishLevel();
  } else {
    setToast(`Found ${hit.label}! +${points} points · ${remaining()} still hiding.`, "good");
    renderHud();
  }
}

function scenePoint(event, side) {
  const rect = scenes[side].getBoundingClientRect();
  return {
    x: Math.min(800, Math.max(0, ((event.clientX - rect.left) / rect.width) * 800)),
    y: Math.min(600, Math.max(0, ((event.clientY - rect.top) / rect.height) * 600)),
  };
}

function positionAim() {
  document.querySelectorAll(".aim").forEach((aim) => {
    const active = aim.dataset.side === state.aim.side;
    aim.style.left = `${state.aim.x / 8}%`;
    aim.style.top = `${state.aim.y / 6}%`;
    aim.style.visibility = active ? "visible" : "hidden";
  });
}

function useHint() {
  if (state.finished || state.hints === 0) return;
  const hidden = currentLevel().differences.filter((difference) => !state.found.has(difference.id));
  if (!hidden.length) return;
  const target = state.shotMode ? hidden[0] : hidden[Math.floor(Math.random() * hidden.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.combo = 0;
  for (const side of ["left", "right"]) {
    const ring = document.createElement("span");
    ring.className = "hint-ring";
    ring.style.left = `${target.x / 8}%`;
    ring.style.top = `${target.y / 6}%`;
    scenes[side].append(ring);
    setTimeout(() => ring.remove(), 2200);
  }
  setToast(`Hint: look closely for ${target.label}. −50 points.`);
  sound.hint();
  renderHud();
}

function bindScene(side) {
  const scene = scenes[side];
  scene.addEventListener("click", (event) => {
    const point = scenePoint(event, side);
    state.aim = { side, ...point };
    scene.classList.remove("keyboard-aim");
    guess(side, point.x, point.y);
  });
  scene.addEventListener("focus", () => {
    state.aim.side = side;
    scene.classList.add("keyboard-aim");
    positionAim();
  });
  scene.addEventListener("blur", () => scene.classList.remove("keyboard-aim"));
  scene.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 42 : 20;
    const moves = {
      ArrowLeft: [-step, 0], ArrowRight: [step, 0],
      ArrowUp: [0, -step], ArrowDown: [0, step],
    };
    if (moves[event.key]) {
      event.preventDefault();
      state.aim.side = side;
      state.aim.x = Math.min(800, Math.max(0, state.aim.x + moves[event.key][0]));
      state.aim.y = Math.min(600, Math.max(0, state.aim.y + moves[event.key][1]));
      scene.classList.add("keyboard-aim");
      positionAim();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      guess(side, state.aim.x, state.aim.y);
    }
  });
}

function applyShotMode() {
  const presets = {
    cover: { level: "harbor", found: ["lighthouse-band", "sail-emblem", "cottage-window"], score: 375, elapsed: 48, combo: 3, misses: 1 },
    conservatory: { level: "conservatory", found: ["butterfly", "garden-clock"], score: 225, elapsed: 61, combo: 2, misses: 0 },
    market: { level: "night-market", found: ["round-lantern", "awning", "noodle-bowl", "moon"], score: 550, elapsed: 83, combo: 4, misses: 1, hint: true },
    observatory: { level: "observatory", found: ["telescope", "constellation", "ringed-planet", "owl", "fence-lantern"], score: 725, elapsed: 104, combo: 5, misses: 2 },
  };
  const preset = presets[state.shotMode];
  if (!preset) return false;
  const level = levelById(preset.level);
  state.campaignScore = preset.score;
  startLevel(LEVELS.indexOf(level), { ...preset, quiet: true });
  setToast(`${remaining()} differences still hiding — gold rings mark the ones already found.`, "good");
  if (preset.hint) {
    state.hints = 3;
    useHint();
    state.score = preset.score;
    state.hints = 2;
    renderHud();
    setToast("Hint ring active · 5 differences still hiding in the night market.");
  }
  return true;
}

buildLevelMap();
bindScene("left");
bindScene("right");
$("#hintButton").addEventListener("click", useHint);
$("#restartButton").addEventListener("click", () => startLevel(state.levelIndex));
$("#skipButton").addEventListener("click", () => startLevel(state.levelIndex + 1));
$("#nextButton").addEventListener("click", () => startLevel(state.levelIndex + 1));
$("#replayButton").addEventListener("click", () => startLevel(state.levelIndex));
$("#soundButton").addEventListener("click", () => {
  const muted = sound.toggle();
  $("#soundButton").classList.toggle("muted", muted);
  $("#soundButton").setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
  setToast(muted ? "Sound off." : "Sound on.");
});
const help = $("#helpDialog");
$("#helpButton").addEventListener("click", () => help.showModal());
$("#closeHelpButton").addEventListener("click", () => help.close());
$("#startHelpButton").addEventListener("click", () => help.close());
document.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea, select")) return;
  const key = event.key.toLowerCase();
  if (key === "h") useHint();
  if (key === "r") startLevel(state.levelIndex);
  if (key === "m") $("#soundButton").click();
  if (["1", "2", "3", "4"].includes(key)) startLevel(Number(key) - 1);
});

if (!applyShotMode()) startLevel(0);

// A small read-only handle for local automated checks; it cannot change the score.
window.__twinPostcards = Object.freeze({
  snapshot: () => ({
    level: currentLevel().id,
    found: [...state.found],
    remaining: remaining(),
    score: state.score,
    misses: state.misses,
    finished: state.finished,
  }),
});
