/* ============================================
   TAMPOLIN — script
   ============================================ */

// ---------- State ----------
let count = 0;
let soundOn = true;
let audioCtx = null;

const weapons = ["🖐️", "🩴", "👞", "🐟", "🥖", "✋", "🪑", "🍳"];
const slapWords = ["PLAK!", "PLOK!", "BUAGH!", "DUAR!", "PLAAK!", "TAK!"];

// ---------- DOM refs ----------
const counterEl = document.getElementById("counter");
const resetBtn = document.getElementById("resetBtn");
const slapBtn = document.getElementById("slapBtn");
const soundBtn = document.getElementById("soundBtn");
const nameInput = document.getElementById("nameInput");
const urlInput = document.getElementById("urlInput");
const uploadBtn = document.getElementById("uploadBtn");
const fileInput = document.getElementById("fileInput");
const targetImage = document.getElementById("targetImage");
const imageShake = document.getElementById("imageShake");
const namePlate = document.getElementById("namePlate");
const nameText = document.getElementById("nameText");
const weaponLayer = document.getElementById("weaponLayer");
const markLayer = document.getElementById("markLayer");
const textLayer = document.getElementById("textLayer");

// ---------- Default placeholder face (SVG) ----------
const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#3d8bb8"/>
      <circle cx="200" cy="170" r="80" fill="#f4cba0"/>
      <rect x="120" y="240" width="160" height="160" fill="#3d3d3d"/>
      <polygon points="200,260 180,310 220,310" fill="#a855f7"/>
      <circle cx="175" cy="160" r="6" fill="#222"/>
      <circle cx="225" cy="160" r="6" fill="#222"/>
      <path d="M 175 200 Q 200 215 225 200" stroke="#222" stroke-width="3" fill="none"/>
      <path d="M 140 110 Q 200 80 260 110 L 250 130 Q 200 105 150 130 Z" fill="#1a1a1a"/>
    </svg>
  `);

targetImage.src = placeholder;

// ---------- Helpers ----------
function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function playSlapSound() {
  if (!soundOn) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const bufferSize = audioCtx.sampleRate * 0.15;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.5);
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1800;
    const gain = audioCtx.createGain();
    gain.gain.value = 0.6;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start();
  } catch (e) {
    /* ignore */
  }
}

// ---------- Slap action ----------
function handleSlap() {
  const weapon = rand(weapons);
  const word = rand(slapWords);

  count++;
  counterEl.textContent = count;
  resetBtn.hidden = false;

  // Bump counter
  counterEl.classList.remove("bump");
  void counterEl.offsetWidth; // restart animation
  counterEl.classList.add("bump");

  // Shake face
  imageShake.classList.remove("shake");
  void imageShake.offsetWidth;
  imageShake.classList.add("shake");

  // Flying weapon
  const weaponEl = document.createElement("div");
  weaponEl.className = "weapon";
  weaponEl.textContent = weapon;
  weaponLayer.appendChild(weaponEl);
  setTimeout(() => weaponEl.remove(), 600);

  // Red palm mark
  const markEl = document.createElement("div");
  markEl.className = "red-mark";
  markEl.textContent = "✋";
  markLayer.appendChild(markEl);
  setTimeout(() => markEl.remove(), 700);

  // SFX text
  const sfxEl = document.createElement("div");
  sfxEl.className = "sfx";
  sfxEl.textContent = word;
  sfxEl.style.left = 30 + Math.random() * 30 + "%";
  sfxEl.style.top = 20 + Math.random() * 30 + "%";
  textLayer.appendChild(sfxEl);
  setTimeout(() => sfxEl.remove(), 600);

  playSlapSound();
}

// ---------- Inputs ----------
nameInput.addEventListener("input", (e) => {
  const v = e.target.value;
  if (v) {
    nameText.textContent = v;
    namePlate.hidden = false;
  } else {
    namePlate.hidden = true;
  }
});

urlInput.addEventListener("input", (e) => {
  const url = e.target.value.trim();
  targetImage.src = url || placeholder;
});

targetImage.addEventListener("error", () => {
  targetImage.src = placeholder;
});

uploadBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    targetImage.src = ev.target.result;
    urlInput.value = "";
  };
  reader.readAsDataURL(file);
});

// ---------- Buttons ----------
slapBtn.addEventListener("click", handleSlap);

resetBtn.addEventListener("click", () => {
  count = 0;
  counterEl.textContent = "0";
  resetBtn.hidden = true;
});

soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? "🔊 SOUND ON" : "🔇 SOUND OFF";
});
