/* ═══════════════════════════════════════════
   FRUITY — script.js
   ═══════════════════════════════════════════ */

// ── Data ─────────────────────────────────────────────────────────────────────

const h1Texts   = ["Pear", "Apple", "Exotic"];

const logoColors = [
  "var(--pear-logo)",
  "var(--apple-logo)",
  "var(--exotic-logo)"
];

const keyframes = [
  "wave-pear-effect",
  "wave-apple-effect",
  "wave-exotic-effect"
];

// ── DOM references ────────────────────────────────────────────────────────────

const prevButton       = document.getElementById("prevButton");
const nextButton       = document.getElementById("nextButton");
const caneLabels       = document.querySelector(".cane-labels");
const sectionContainer = document.querySelector(".section-container");
const h1El             = document.querySelector(".h1");
const logoEl           = document.querySelector(".logo");

// ── State ─────────────────────────────────────────────────────────────────────

let currentIndex    = 0;   // which slide we're on (0-based)
let currentPosition = 0;   // CSS left value in vw units (0, -100, -200)

// ── Initial GSAP entrance ─────────────────────────────────────────────────────

gsap.from(".fruit-image", { y: "-100vh", delay: 0.5, duration: 0.8, ease: "power2.out" });

gsap.to(".fruit-image img", {
  x:        "random(-20, 20)",
  y:        "random(-20, 20)",
  duration: 2,
  ease:     "none",
  yoyo:     true,
  repeat:   -1
});

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Sync button colours and wave animation keyframes to the current slide.
 * nextButton gets the colour of the *next* slide (where we're going).
 * prevButton gets the colour of the *previous* slide (where we came from).
 */
function syncButtons() {
  const nextColor = logoColors[currentIndex + 1] || null;
  const prevColor = logoColors[currentIndex - 1] || null;

  if (nextColor) nextButton.style.color = nextColor;
  if (prevColor) prevButton.style.color = prevColor;

  nextButton.style.animationName = keyframes[currentIndex + 1] || "none";
  prevButton.style.animationName = keyframes[currentIndex - 1] || "none";
}

/**
 * Show / hide the prev and next arrows based on current slide.
 */
function syncArrowVisibility() {
  prevButton.style.display = currentIndex === 0 ? "none" : "block";
  nextButton.style.display = currentIndex === h1Texts.length - 1 ? "none" : "block";
}

/**
 * Update the cane-labels strip and section slider to the new position.
 * position is in vw percentage (0, -100, -200).
 */
function moveTo(positionVw) {
  caneLabels.style.left       = `${positionVw}%`;
  sectionContainer.style.left = `${positionVw}%`;
}

/**
 * Animate in the new slide's heading + fruit images.
 * direction: "down" when going forward, "up" when going back.
 */
function animateIn(direction) {
  const fromY = direction === "down" ? "20%" : "-20%";

  gsap.fromTo(
    h1El,
    { y: fromY, opacity: 0 },
    { y: "0%",  opacity: 1, duration: 0.45, ease: "power2.out" }
  );

  const fruitFromY = direction === "down" ? "-100vh" : "100vh";
  gsap.from(".fruit-image", {
    y:        fruitFromY,
    delay:    0.35,
    duration: 0.55,
    ease:     "power2.out"
  });
}

// ── Next button ───────────────────────────────────────────────────────────────

nextButton.addEventListener("click", () => {
  if (currentIndex >= h1Texts.length - 1) return;

  currentIndex++;
  currentPosition -= 100;

  // Move slider & cane labels
  moveTo(currentPosition);

  // Update h1 text
  h1El.textContent = h1Texts[currentIndex];

  // Animate logo colour
  gsap.to(logoEl, { color: logoColors[currentIndex], duration: 0.8 });

  // Animate in content
  animateIn("down");

  // Sync UI state
  syncArrowVisibility();
  syncButtons();
});

// ── Prev button ───────────────────────────────────────────────────────────────

prevButton.addEventListener("click", () => {
  if (currentIndex <= 0) return;

  currentIndex--;
  currentPosition += 100;

  // Move slider & cane labels
  moveTo(currentPosition);

  // Update h1 text
  h1El.textContent = h1Texts[currentIndex];

  // Animate logo colour
  gsap.to(logoEl, { color: logoColors[currentIndex], duration: 0.8 });

  // Animate in content
  animateIn("up");

  // Sync UI state
  syncArrowVisibility();
  syncButtons();
});

// ── Keyboard navigation ───────────────────────────────────────────────────────

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown") nextButton.click();
  if (e.key === "ArrowLeft"  || e.key === "ArrowUp")   prevButton.click();
});

// ── Initial state ─────────────────────────────────────────────────────────────

syncArrowVisibility();
syncButtons();
