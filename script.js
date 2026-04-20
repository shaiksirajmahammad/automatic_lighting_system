// ===== STATE =====
let isDay = true;

// ===== GENERATE STARS =====
const starsEl = document.getElementById('stars');
for (let i = 0; i < 60; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2.5 + 1;
  s.style.cssText = `
    left:${Math.random()*100}%;
    top:${Math.random()*70}%;
    width:${size}px;
    height:${size}px;
    animation-delay:${(Math.random()*3).toFixed(2)}s;
    animation-duration:${(Math.random()*2+2).toFixed(2)}s;
  `;
  starsEl.appendChild(s);
}

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  const timeEl = document.getElementById('clock-time');
  if (timeEl) timeEl.textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);

// Inject clock badge into scene
const scene = document.getElementById('scene');
const badge = document.createElement('div');
badge.className = 'info-badge';
badge.innerHTML = `
  <div class="badge-time" id="clock-time">--:--:--</div>
  <div class="badge-label">System Time</div>
`;
scene.appendChild(badge);
updateClock();

// ===== TOGGLE DAYLIGHT =====
function toggleDaylight() {
  isDay = !isDay;
  updateScene();
}

function updateScene() {
  const scene       = document.getElementById('scene');
  const btn         = document.getElementById('toggle-btn');
  const btnIcon     = document.getElementById('btn-icon');
  const btnText     = document.getElementById('btn-text');
  const panelIcon   = document.getElementById('panel-icon');

  // Scene class
  scene.className = 'scene ' + (isDay ? 'day' : 'night');

  // Button
  btn.className = 'daylight-btn ' + (isDay ? 'btn-day' : 'btn-night');
  btnIcon.textContent = isDay ? '☀' : '☽';
  btnText.textContent = isDay ? 'Daylight: ON' : 'Daylight: OFF';
  panelIcon.textContent = isDay ? '☀' : '🌙';

  // Status indicators
  const sensorDot = document.getElementById('sensor-dot');
  const ledDot    = document.getElementById('led-dot');
  const relayDot  = document.getElementById('relay-dot');
  const ldrVal    = document.getElementById('ldr-val');
  const ledVal    = document.getElementById('led-val');
  const relayVal  = document.getElementById('relay-val');
  const ldrBar    = document.getElementById('ldr-bar');

  // Circuit SVG elements
  const ledSym    = document.getElementById('led-sym');
  const ledBar    = document.getElementById('led-bar');
  const ledArrows = document.getElementById('led-arrows');
  const ledLabel  = document.getElementById('led-label');
  const relayBox  = document.getElementById('relay-box');
  const w2        = document.getElementById('w2');
  const w3        = document.getElementById('w3');

  // Street poles
  const poles = [
    document.getElementById('pole1'),
    document.getElementById('pole2'),
    document.getElementById('pole3'),
  ];

  // Building windows
  const wins = ['bw1','bw2','bw3','bw4','bw5','bw6','bw7','bw8','bw9','bw10']
    .map(id => document.getElementById(id)).filter(Boolean);

  if (isDay) {
    // ---- DAY MODE ----
    sensorDot.className = 'status-dot dot-green';
    ledDot.className    = 'status-dot dot-off';
    relayDot.className  = 'status-dot dot-off';
    ldrVal.textContent  = 'HIGH';
    ledVal.textContent  = 'OFF';
    relayVal.textContent = 'OPEN';
    ldrBar.style.width  = '88%';
    ldrBar.style.background = 'linear-gradient(90deg, #42A5F5, #66BB6A)';

    poles.forEach(p => { p.className = 'pole-group led-off'; });
    wins.forEach(w => { w.className = 'building-window'; });

    // Circuit — reset
    ledSym.setAttribute('fill', 'rgba(80,80,80,.5)');
    ledSym.setAttribute('stroke', '#888');
    ledBar.setAttribute('stroke', '#888');
    ledArrows.style.opacity = '0';
    ledLabel.textContent = 'LED OFF';
    ledLabel.setAttribute('fill', '#888');
    relayBox.setAttribute('fill', 'rgba(40,60,120,.15)');
    relayBox.setAttribute('stroke', '#3A5FA8');
    w2.setAttribute('stroke', '#5B6FD0');
    w3.setAttribute('stroke', '#3A5FA8');

  } else {
    // ---- NIGHT MODE ----
    sensorDot.className = 'status-dot dot-red';
    ledDot.className    = 'status-dot dot-yellow';
    relayDot.className  = 'status-dot dot-green';
    ldrVal.textContent  = 'LOW';
    ledVal.textContent  = 'ON';
    relayVal.textContent = 'CLOSED';
    ldrBar.style.width  = '10%';
    ldrBar.style.background = 'linear-gradient(90deg, #EF5350, #FF8A65)';

    poles.forEach(p => { p.className = 'pole-group led-on'; });
    wins.forEach(w => { w.className = 'building-window lit'; });

    // Circuit — active
    ledSym.setAttribute('fill', '#FFE566');
    ledSym.setAttribute('stroke', '#FFB800');
    ledBar.setAttribute('stroke', '#FFB800');
    ledArrows.style.opacity = '1';
    ledLabel.textContent = 'LED ON';
    ledLabel.setAttribute('fill', '#FFE566');
    relayBox.setAttribute('fill', 'rgba(60,160,80,.2)');
    relayBox.setAttribute('stroke', '#66BB6A');
    w2.setAttribute('stroke', '#66BB6A');
    w3.setAttribute('stroke', '#66BB6A');
  }
}
