// Moonrise Elsewhere v0.1
// Edit this list to rename moon moods or adjust how the interaction assigns states.
// Each state maps to a moon image and glow palette in style.css.
const moonStates = ["core", "pixel", "oil", "embroidered", "dream", "red"];
const moonImages = [
  "assets/images/moons/processed/moon-real-white-normalized.png",
  "assets/images/moons/processed/moon-pixel-warm-normalized.png",
  "assets/images/moons/processed/moon-oil-gold-normalized.png",
  "assets/images/moons/processed/moon-embroidery-green-normalized.png",
  "assets/images/moons/processed/moon-dream-purple-normalized.png",
  "assets/images/moons/processed/moon-anime-red-normalized.png",
];
const mobileQuery = window.matchMedia("(hover: none), (pointer: coarse)");
const enterButton = document.querySelector("[data-enter]");
let cycleTimer = null;
let activeState = "core";

// Preload local moon images so state changes feel immediate.
moonImages.forEach((src) => {
  const image = new Image();
  image.src = src;
});

function setMoonState(state) {
  if (!moonStates.includes(state) || state === activeState) {
    return;
  }

  activeState = state;
  document.body.dataset.moonState = state;
}

function stateFromPointer(x, y) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const centerX = width / 2;
  const centerY = height / 2;
  const distanceFromCenter = Math.hypot(x - centerX, y - centerY);
  const coreRadius = Math.min(width, height) * 0.18;

  // The center of the screen keeps the moon in its calm core mood.
  if (distanceFromCenter < coreRadius) {
    return "core";
  }

  // Screen regions create different moon atmospheres.
  if (y < height * 0.34 && x < centerX) {
    return "pixel";
  }

  if (y < height * 0.34 && x >= centerX) {
    return "oil";
  }

  if (y >= height * 0.34 && y < height * 0.66) {
    return "embroidered";
  }

  if (x < centerX) {
    return "dream";
  }

  return "red";
}

function handlePointerMove(event) {
  if (mobileQuery.matches) {
    return;
  }

  setMoonState(stateFromPointer(event.clientX, event.clientY));
}

function startMobileCycle() {
  stopMobileCycle();

  let index = 0;
  cycleTimer = window.setInterval(() => {
    index = (index + 1) % moonStates.length;
    setMoonState(moonStates[index]);
  }, 3600);
}

function stopMobileCycle() {
  if (cycleTimer) {
    window.clearInterval(cycleTimer);
    cycleTimer = null;
  }
}

function syncInteractionMode() {
  if (mobileQuery.matches) {
    startMobileCycle();
    return;
  }

  stopMobileCycle();
  setMoonState("core");
}

enterButton?.addEventListener("click", () => {
  document.querySelector("#moonrise-map")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

window.addEventListener("pointermove", handlePointerMove, { passive: true });
mobileQuery.addEventListener("change", syncInteractionMode);
syncInteractionMode();
