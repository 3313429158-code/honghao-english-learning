const INITIAL_ANGLE = 44;
const APPROACH_MS = 460;
const TRANSFER_MS = 2200;
const positive = '#ffc0a2';
const negative = '#87e8ff';
const neutral = '#d0e1ec';

function instrument(x, name) {
  return `<g transform="translate(${x} 0)" data-instrument="${name}">
    <ellipse cx="0" cy="256" rx="91" ry="11" fill="#081421" opacity=".52"/>
    <rect x="-80" y="125" width="160" height="129" rx="18" fill="url(#pair-glass)" stroke="#93bbd1" stroke-width="2"/>
    <path d="M-65 141V225" stroke="#c3e8f4" stroke-width="3" opacity=".38" stroke-linecap="round"/>
    <rect x="-53" y="114" width="106" height="17" rx="5" fill="url(#pair-metal)" stroke="#a4bdca"/>
    <rect x="-14" y="114" width="28" height="17" rx="5" fill="#76614a"/>
    <path d="M0 88v68" stroke="#b5cbd7" stroke-width="8"/>
    <circle cy="86" r="19" fill="url(#pair-ball)" stroke="#d7e5eb" stroke-width="1.2"/>
    <rect x="-84" y="246" width="168" height="9" rx="4" fill="url(#pair-metal)"/>
    <path data-foil="left" d="M-1 0h-5v61l4 6 5-6V0z" fill="url(#pair-foil)"/>
    <path data-foil="right" d="M1 0h5v61l-4 6-5-6V0z" fill="url(#pair-foil)"/>
    <circle cy="156" r="5" fill="#f8da90"/>
    <text data-charge y="73" text-anchor="middle" font-size="27" font-weight="700"/>
    <text y="283" text-anchor="middle" fill="#eaf5fc" font-size="23" font-weight="700">验电器 ${name}</text>
  </g>`;
}

function pairStage() {
  return `<svg viewBox="80 0 620 298" aria-hidden="true">
    <defs>
      <linearGradient id="pair-metal" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#edf5f6"/><stop offset=".4" stop-color="#a9beca"/><stop offset="1" stop-color="#547185"/>
      </linearGradient>
      <radialGradient id="pair-ball" cx=".35" cy=".26" r=".75">
        <stop stop-color="#fbffff"/><stop offset=".45" stop-color="#aec8d6"/><stop offset="1" stop-color="#52718a"/>
      </radialGradient>
      <linearGradient id="pair-glass" x2="1" y2="1">
        <stop stop-color="#a6deed" stop-opacity=".25"/><stop offset=".65" stop-color="#7aaec5" stop-opacity=".09"/><stop offset="1" stop-color="#6ea0c1" stop-opacity=".28"/>
      </linearGradient>
      <linearGradient id="pair-foil">
        <stop stop-color="#cc9e48"/><stop offset=".45" stop-color="#fff0b4"/><stop offset="1" stop-color="#e8ae4b"/>
      </linearGradient>
      <marker id="pair-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 10 5 0 10z" fill="${negative}"/>
      </marker>
    </defs>
    <path d="M106 258H674" stroke="#66849b" stroke-width="2"/>
    ${instrument(205, 'M')}
    ${instrument(575, 'N')}
    <g data-pair-rod>
      <path d="M205 82H575" stroke="#243e54" stroke-width="13" stroke-linecap="round"/>
      <path d="M205 82H575" stroke="#bdcfd7" stroke-width="9" stroke-linecap="round"/>
      <rect x="377" y="43" width="26" height="41" rx="8" fill="#a97b50" stroke="#e8b987" stroke-width="2"/>
      <path d="M384 50v25" stroke="#eed0a4" stroke-width="2" opacity=".6" stroke-linecap="round"/>
    </g>
    <g data-pair-path visibility="hidden">
      <path d="M542 110H238" stroke="${negative}" stroke-width="2.5" marker-end="url(#pair-arrow)"/>
      <text x="390" y="137" text-anchor="middle" fill="${negative}" font-size="23" font-weight="700">电子移动方向</text>
    </g>
    <g data-pair-electrons fill="${negative}" stroke="#102b40" stroke-width="1.3">
      ${Array.from({length: 5}, () => '<circle cy="82" r="6" visibility="hidden"/>').join('')}
    </g>
  </svg>`;
}

const main = document.querySelector('main');
const modes = document.createElement('div');
modes.className = 'electroscope-modes';
modes.setAttribute('role', 'group');
modes.setAttribute('aria-label', '验电器演示选择');
modes.innerHTML = `<button type="button" aria-pressed="true">单个验电器</button>
  <button type="button" aria-pressed="false">两个验电器</button>`;

const panel = document.createElement('section');
panel.className = 'electroscope-pair';
panel.hidden = true;
panel.setAttribute('aria-label', '两个验电器接通演示');
panel.innerHTML = `<div class="tools">
    <button type="button" data-pair-connect>用金属棒接通</button>
    <button type="button" data-pair-reset>复位</button>
  </div>
  ${pairStage()}
  <div class="electroscope-readings">
    <div class="electroscope-reading"><span data-pair-meter>M · 正电</span><output aria-live="off" aria-label="M 的箔片张角">44°</output><small>两片箔的夹角</small></div>
    <div class="electroscope-reading"><span data-pair-meter>N · 负电</span><output aria-live="off" aria-label="N 的箔片张角">44°</output><small>两片箔的夹角</small></div>
  </div>
  <footer>
    <p data-pair-status role="status"></p>
    <small>两台验电器初始带等量异种电荷。电子移动和张角均为慢动作示意。</small>
  </footer>`;
const [singleMode, pairMode] = modes.querySelectorAll('button');
const singleStage = document.getElementById('single-stage');
singleStage.before(modes);
singleStage.after(panel);

function switchView(showPair) {
  main.dataset.electroscopeView = showPair ? 'pair' : 'single';
  singleMode.setAttribute('aria-pressed', String(!showPair));
  pairMode.setAttribute('aria-pressed', String(showPair));
  panel.hidden = !showPair;
}
singleMode.addEventListener('click', () => switchView(false));
pairMode.addEventListener('click', () => switchView(true));

const connect = panel.querySelector('[data-pair-connect]');
const reset = panel.querySelector('[data-pair-reset]');
const status = panel.querySelector('[data-pair-status]');
const rod = panel.querySelector('[data-pair-rod]');
const direction = panel.querySelector('[data-pair-path]');
const electrons = [...panel.querySelectorAll('[data-pair-electrons] circle')];
const readings = [...panel.querySelectorAll('output')];
const meterLabels = [...panel.querySelectorAll('[data-pair-meter]')];
const instruments = [...panel.querySelectorAll('[data-instrument]')].map(group => ({
  left: group.querySelector('[data-foil="left"]'),
  right: group.querySelector('[data-foil="right"]'),
  charge: group.querySelector('[data-charge]'),
}));
const clamp = value => Math.max(0, Math.min(1, value));
let frame = 0;

function paint(approach, transfer) {
  rod.setAttribute('transform', `translate(0 ${-30 * (1 - approach)})`);
  direction.setAttribute('visibility', approach === 1 ? 'visible' : 'hidden');
  const angle = INITIAL_ANGLE * Math.pow(1 - transfer, 1.35);
  instruments.forEach(({ left, right, charge }, index) => {
    const settled = transfer === 1;
    left.setAttribute('transform', `translate(0 156) rotate(${angle / 2})`);
    right.setAttribute('transform', `translate(0 156) rotate(${-angle / 2})`);
    charge.setAttribute('fill', settled ? neutral : index === 0 ? positive : negative);
    charge.textContent = settled ? '0' : index === 0 ? '＋' : '−';
    meterLabels[index].textContent = (index === 0 ? 'M' : 'N') + ' · ' +
      (settled ? '不带净电荷' : index === 0 ? '正电' : '负电');
    readings[index].value = (settled ? 0 : Math.max(1, Math.round(angle))) + '°';
  });
  electrons.forEach((dot, index) => {
    const travel = (transfer - index * .09) / .55;
    const moving = approach === 1 && travel > 0 && travel < 1 && transfer < 1;
    dot.setAttribute('visibility', moving ? 'visible' : 'hidden');
    if (moving) dot.setAttribute('cx', String(575 - 370 * travel));
  });
}

function finish() {
  frame = 0;
  paint(1, 1);
  status.textContent = '电子已从 N 移向 M。两台原来带等量异种电荷，接通后都恢复中性，箔片合拢。';
}

connect.addEventListener('click', () => {
  connect.disabled = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }
  const start = performance.now();
  let connected = false;
  status.textContent = '金属棒正在靠近两只验电器的金属球。';
  function animate(now) {
    const elapsed = now - start;
    const approach = clamp(elapsed / APPROACH_MS);
    const transfer = clamp((elapsed - APPROACH_MS) / TRANSFER_MS);
    if (transfer === 1) {
      finish();
      return;
    }
    if (approach === 1 && !connected) {
      connected = true;
      status.textContent = '接通了。沿着金属棒看，电子正在从 N 移向 M，两边的箔片逐渐合拢。';
    }
    paint(approach, transfer);
    frame = requestAnimationFrame(animate);
  }
  frame = requestAnimationFrame(animate);
});

function resetPair() {
  cancelAnimationFrame(frame);
  frame = 0;
  connect.disabled = false;
  paint(0, 0);
  status.textContent = '接通前，M 带正电、N 带负电。先看两台验电器的箔片张开了多少。';
}
reset.addEventListener('click', resetPair);
resetPair();
