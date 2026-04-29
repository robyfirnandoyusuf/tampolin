import React, { useRef, useState } from "react";

// const weapons = ["🖐️", "🩴", "👞", "🐟", "🥖", "✋", "🪑", "🍳"];
const slapImageUrl = "https://i.imgflip.com/6ab1pg.png";
const slapWords = ["PLAK!", "PLOK!", "BUAGH!", "DUAR!", "PLAAK!", "TAK!"];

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

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}
function playSlapSound(audioRef, soundOn) {
  if (!soundOn) return;

  try {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  } catch {
    // Browser bisa blok audio kalau belum ada interaksi user.
  }
}
// function playSlapSound(audioCtxRef, soundOn) {
//   if (!soundOn) return;

//   try {
//     const AudioContextClass = window.AudioContext || window.webkitAudioContext;
//     if (!AudioContextClass) return;

//     if (!audioCtxRef.current) {
//       audioCtxRef.current = new AudioContextClass();
//     }

//     const audioCtx = audioCtxRef.current;
//     const bufferSize = audioCtx.sampleRate * 0.15;
//     const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
//     const data = buffer.getChannelData(0);

//     for (let i = 0; i < bufferSize; i += 1) {
//       data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.5);
//     }

//     const noise = audioCtx.createBufferSource();
//     noise.buffer = buffer;

//     const filter = audioCtx.createBiquadFilter();
//     filter.type = "lowpass";
//     filter.frequency.value = 1800;

//     const gain = audioCtx.createGain();
//     gain.gain.value = 0.6;

//     noise.connect(filter);
//     filter.connect(gain);
//     gain.connect(audioCtx.destination);
//     noise.start();
//   } catch {
//     // Browser can block audio until user interaction. Safe to ignore.
//   }
// }

export default function TampolinApp() {
  const [count, setCount] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [name, setName] = useState("");
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [url, setUrl] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [bumpKey, setBumpKey] = useState(0);
  const [effects, setEffects] = useState([]);

  const fileInputRef = useRef(null);
  // const audioCtxRef = useRef(null);
  const audioRef = useRef(null);

  const handleSlap = () => {
    const id = crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
    const effect = {
      id,
      // weapon: randomItem(weapons),
      word: randomItem(slapWords),
      left: 30 + Math.random() * 30,
      top: 20 + Math.random() * 30,
    };

    setCount((current) => current + 1);
    setShakeKey((current) => current + 1);
    setBumpKey((current) => current + 1);
    setEffects((current) => [...current, effect]);

    window.setTimeout(() => {
      setEffects((current) => current.filter((item) => item.id !== id));
    }, 700);

    // playSlapSound(audioCtxRef, soundOn);
    playSlapSound(audioRef, soundOn);
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleUrlChange = (event) => {
    const nextUrl = event.target.value.trim();
    setUrl(event.target.value);
    setImageSrc(nextUrl || placeholder);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      setImageSrc(String(readerEvent.target?.result || placeholder));
      setUrl("");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="app">
      <audio ref={audioRef} src="/slap.mp3" preload="auto" />
      <style>{styles}</style>

      <div className="dotted-bg" />
      <div className="sticker sticker-tr">✋</div>
      <div className="sticker sticker-bl">✋</div>

      <header>
        <h1 className="title">TAMPOLIN</h1>
        <p className="subtitle">
          tampol (en: slap) online - masukin nama & foto mantanmu, terus tampol sampe puas 🔥
        </p>
      </header>

      <main>
        <section className="counter-wrap" aria-label="Slap counter">
          <div className="counter-label">SLAP COUNTER</div>
          <div className="counter-box">
            <div key={bumpKey} className="counter-number bump">
              {count}
            </div>
          </div>
          {count > 0 && (
            <button type="button" className="reset-btn" onClick={handleReset}>
              reset counter
            </button>
          )}
        </section>

        <section className="card" aria-label="Tampolin card">
          <div className="image-wrap">
            <div key={shakeKey} className="image-shake shake">
              <img
                src={imageSrc}
                alt="target"
                draggable="false"
                onError={() => setImageSrc(placeholder)}
              />
            </div>

            <div className="anim-layer">
              {effects.map((effect) => (
                <div key={`${effect.id}-mark`} className="red-mark">
                  ✋
                </div>
              ))}
            </div>

            <div className="anim-layer">
              {effects.map((effect) => (
                // <div key={`${effect.id}-weapon`} className="weapon">
                //   {effect.weapon}
                // </div>
                  <img
                    key={`${effect.id}-weapon`}
                    className="weapon-img"
                    src={slapImageUrl}
                    alt="hand slap"
                    draggable="false"
                  />
              ))}
            </div>

            <div className="anim-layer">
              {effects.map((effect) => (
                <div
                  key={`${effect.id}-text`}
                  className="sfx"
                  style={{ left: `${effect.left}%`, top: `${effect.top}%` }}
                >
                  {effect.word}
                </div>
              ))}
            </div>

            {name && (
              <div className="name-plate">
                <p>{name}</p>
              </div>
            )}
          </div>

          <div className="inputs">
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your ex..."
            />

            <div className="row">
              <input
                type="text"
                value={url}
                onChange={handleUrlChange}
                placeholder="Link your ex's pic (URL)..."
              />
              <button
                type="button"
                id="uploadBtn"
                title="Upload dari galeri"
                onClick={() => fileInputRef.current?.click()}
              >
                📁
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
              />
            </div>
          </div>

          <button type="button" className="slap-btn" onClick={handleSlap}>
            SLAPP!!! 👋
          </button>
        </section>
      </main>

      <footer>
        <span>(c) 2026 - greycat</span>
        <button type="button" className="sound-btn" onClick={() => setSoundOn((value) => !value)}>
          {soundOn ? "🔊 SOUND ON" : "🔇 SOUND OFF"}
        </button>
      </footer>
    </div>
  );
}

const styles = `
@import url("https://fonts.googleapis.com/css2?family=Lilita+One&family=Bungee&family=Inter:wght@400;500;600&display=swap");

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body,
#root {
  min-height: 100vh;
}

body {
  margin: 0;
}

.app {
  font-family: "Inter", system-ui, sans-serif;
  background: #fef3c7;
  color: #111;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

.dotted-bg {
  position: fixed;
  inset: 0;
  background-image: radial-gradient(#dc262615 1.5px, transparent 1.5px);
  background-size: 22px 22px;
  pointer-events: none;
  z-index: 0;
}

.sticker {
  position: absolute;
  font-size: 3rem;
  animation: float 3s ease-in-out infinite;
  z-index: 1;
  pointer-events: none;
}

.sticker-tr {
  top: 1.5rem;
  right: 1.5rem;
}

.sticker-bl {
  bottom: 8rem;
  left: 2rem;
  font-size: 2.5rem;
  animation-delay: 1s;
}

header {
  position: relative;
  z-index: 10;
  padding: 2rem 1rem 1rem;
  text-align: center;
}

.title {
  font-family: "Bungee", system-ui, sans-serif;
  font-size: clamp(3rem, 9vw, 5rem);
  color: #dc2626;
  display: inline-block;
  transform: rotate(-2deg);
  text-shadow: 4px 4px 0 #000;
  letter-spacing: 1px;
}

.subtitle {
  font-size: 0.95rem;
  color: #404040;
  margin: 0.75rem auto 0;
  max-width: 32rem;
  padding: 0 1rem;
}

main {
  position: relative;
  z-index: 10;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: 1rem 1rem 2rem;
}

.counter-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.counter-label {
  background: #000;
  color: #fff;
  padding: 0.5rem 1.25rem;
  font-family: "Lilita One", system-ui, sans-serif;
  font-size: 0.95rem;
  border-top-left-radius: 0.75rem;
  border-top-right-radius: 0.75rem;
  transform: rotate(-1deg);
  letter-spacing: 0.5px;
}

.counter-box {
  background: #fff;
  border: 4px solid #000;
  border-radius: 1rem;
  padding: 1rem 2rem;
  box-shadow: 6px 6px 0 #000;
  transform: rotate(1deg);
}

.counter-number {
  font-family: "Bungee", system-ui, sans-serif;
  font-size: clamp(3.5rem, 10vw, 6rem);
  color: #000;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.counter-number.bump {
  animation: bumpCount 0.25s ease-out;
}

.reset-btn {
  margin-top: 0.75rem;
  background: none;
  border: none;
  text-decoration: underline;
  font-size: 0.75rem;
  color: #525252;
  cursor: pointer;
}

.reset-btn:hover {
  color: #dc2626;
}

.card {
  background: #fff;
  border: 4px solid #000;
  border-radius: 1rem;
  box-shadow: 8px 8px 0 #000;
  width: 100%;
  max-width: 24rem;
  overflow: hidden;
}

.image-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  background: #f5f5f5;
  overflow: hidden;
}

.image-shake {
  width: 100%;
  height: 100%;
}

.image-shake.shake {
  animation: shakeFace 0.5s ease-in-out;
}

.image-shake img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  pointer-events: none;
  display: block;
}

.anim-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.weapon {
  position: absolute;
  left: 50%;
  top: 50%;
  font-size: min(50vw, 180px);
  animation: slapIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.weapon-img {
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(58vw, 320px);
  height: auto;
  user-select: none;
  pointer-events: none;
  filter: drop-shadow(5px 5px 0 rgba(0, 0, 0, 0.85));
  animation: slapIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.red-mark {
  position: absolute;
  left: 50%;
  top: 50%;
  font-size: 8rem;
  color: #dc2626;
  filter: blur(2px);
  animation: redMark 0.6s ease-out forwards;
}

.sfx {
  position: absolute;
  font-family: "Bungee", system-ui, sans-serif;
  color: #dc2626;
  font-size: clamp(28px, 8vw, 56px);
  text-shadow: 3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000,
    -1px 1px 0 #000;
  -webkit-text-stroke: 1px #000;
  animation: popText 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.name-plate {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  padding: 0.75rem;
}

.name-plate p {
  font-family: "Lilita One", system-ui, sans-serif;
  color: #fff;
  font-size: 1.125rem;
}

.inputs {
  padding: 1rem;
  background: #fafafa;
  border-top: 4px solid #000;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.inputs input[type="text"] {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #000;
  border-radius: 0.5rem;
  font-family: "Inter", system-ui, sans-serif;
  font-size: 0.875rem;
  background: #fff;
}

.inputs input[type="text"]:focus {
  outline: none;
  box-shadow: 0 0 0 2px #dc2626;
}

.row {
  display: flex;
  gap: 0.5rem;
}

.row input {
  flex: 1;
  min-width: 0;
}

#uploadBtn {
  padding: 0.75rem;
  border: 2px solid #000;
  border-radius: 0.5rem;
  background: #fde047;
  font-family: "Lilita One", system-ui, sans-serif;
  font-size: 0.875rem;
  cursor: pointer;
  white-space: nowrap;
}

#uploadBtn:hover {
  background: #facc15;
}

.slap-btn {
  width: 100%;
  background: #dc2626;
  color: #fff;
  font-family: "Bungee", system-ui, sans-serif;
  font-size: 1.4rem;
  padding: 1.25rem;
  border: none;
  border-top: 4px solid #000;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
  letter-spacing: 0.5px;
}

.slap-btn:hover {
  background: #b91c1c;
}

.slap-btn:active {
  background: #991b1b;
  transform: scale(0.98);
}

footer {
  position: relative;
  z-index: 10;
  background: #000;
  color: #fff;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.75rem;
}

.sound-btn {
  padding: 0.25rem 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 0.25rem;
  background: transparent;
  color: #fff;
  font-family: "Lilita One", system-ui, sans-serif;
  cursor: pointer;
}

.sound-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

@media (min-width: 768px) {
  main {
    flex-direction: row;
    gap: 3rem;
    align-items: center;
  }

  .counter-wrap {
    align-items: flex-end;
  }
}

@media (max-width: 768px) {
  .sticker {
    display: none;
  }
}

@keyframes slapIn {
  0% {
    transform: translate(-200%, -50%) rotate(-45deg) scale(0.5);
    opacity: 0;
  }
  40% {
    transform: translate(-50%, -50%) rotate(15deg) scale(1.4);
    opacity: 1;
  }
  70% {
    transform: translate(-50%, -50%) rotate(-8deg) scale(1.2);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) rotate(0) scale(1);
    opacity: 0;
  }
}

@keyframes shakeFace {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  15% { transform: translate(-8px, 2px) rotate(-2deg); }
  30% { transform: translate(7px, -3px) rotate(2deg); }
  45% { transform: translate(-5px, 4px) rotate(-1.5deg); }
  60% { transform: translate(6px, -2px) rotate(1deg); }
  75% { transform: translate(-3px, 1px) rotate(-0.5deg); }
}

@keyframes popText {
  0% {
    transform: translate(-50%, -50%) scale(0) rotate(-15deg);
    opacity: 0;
  }
  30% {
    transform: translate(-50%, -50%) scale(1.4) rotate(8deg);
    opacity: 1;
  }
  70% {
    transform: translate(-50%, -50%) scale(1.1) rotate(-5deg);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1) rotate(0);
    opacity: 0;
  }
}

@keyframes bumpCount {
  0% { transform: scale(1); }
  40% { transform: scale(1.4); color: #dc2626; }
  100% { transform: scale(1); }
}

@keyframes redMark {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.6);
  }
  30% {
    opacity: 0.55;
    transform: translate(-50%, -50%) scale(1.1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.3);
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
`;
