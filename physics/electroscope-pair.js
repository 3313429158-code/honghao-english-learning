const INITIAL_ANGLE = 44;
const APPROACH_MS = 460;
const TRANSFER_MS = 2200;
const positive = '#ffc0a2';
const negative = '#87e8ff';
const neutral = '#d0e1ec';
const setups = {
  negative: [-1, 0],
  positive: [1, 0],
  opposite: [1, -1]
};
const chargeLabels = {'-1': '负电', 0: '不带电', 1: '正电'};
const chargeSymbols = {'-1': '−', 0: '0', 1: '＋'};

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
    ${instrument(205, 'A')}
    ${instrument(575, 'B')}
    <g data-pair-rod>
      <path d="M205 82H575" stroke="#243e54" stroke-width="13" stroke-linecap="round"/>
      <path d="M205 82H575" stroke="#bdcfd7" stroke-width="9" stroke-linecap="round"/>
      <rect x="377" y="43" width="26" height="41" rx="8" fill="#a97b50" stroke="#e8b987" stroke-width="2"/>
      <path d="M384 50v25" stroke="#eed0a4" stroke-width="2" opacity=".6" stroke-linecap="round"/>
    </g>
    <g data-pair-path visibility="hidden">
      <path data-pair-arrow stroke="${negative}" stroke-width="2.5" marker-end="url(#pair-arrow)"/>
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
    <label>初始状态 <select data-pair-setup>
      <option value="negative">课本 · A 带负电，B 不带电</option>
      <option value="positive">课本 · A 带正电，B 不带电</option>
      <option value="opposite">拓展 · A 正电、B 负电（等量）</option>
    </select></label>
    <button type="button" data-pair-connect>用金属棒接通</button>
    <button type="button" data-pair-reset>复位</button>
  </div>
  ${pairStage()}
  <div class="electroscope-readings">
    <div class="electroscope-reading"><span data-pair-meter>A · 负电</span><output aria-live="off" aria-label="A 的箔片张角">44°</output><small>两片箔的夹角</small></div>
    <div class="electroscope-reading"><span data-pair-meter>B · 不带电</span><output aria-live="off" aria-label="B 的箔片张角">0°</output><small>两片箔的夹角</small></div>
  </div>
  <footer>
    <p data-pair-status role="status"></p>
    <small>课本依据为第 44 页图 15.2-1。握住绝缘柄，让金属棒同时接触两只验电器的金属球。动画放慢了电子转移，张角为示意值。</small>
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

const setup = panel.querySelector('[data-pair-setup]');
const connect = panel.querySelector('[data-pair-connect]');
const reset = panel.querySelector('[data-pair-reset]');
const status = panel.querySelector('[data-pair-status]');
const rod = panel.querySelector('[data-pair-rod]');
const direction = panel.querySelector('[data-pair-path]');
const arrow = panel.querySelector('[data-pair-arrow]');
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
  const [a, b] = setups[setup.value];
  const finalCharge = (a + b) / 2;
  const fromA = a < b;
  rod.setAttribute('transform', `translate(0 ${-30 * (1 - approach)})`);
  direction.setAttribute('visibility', approach === 1 && transfer < 1 ? 'visible' : 'hidden');
  arrow.setAttribute('d', fromA ? 'M238 110H542' : 'M542 110H238');
  instruments.forEach(({ left, right, charge }, index) => {
    const initialCharge = index === 0 ? a : b;
    const currentCharge = initialCharge * (1 - transfer) + finalCharge * transfer;
    const angle = INITIAL_ANGLE * Math.pow(Math.abs(currentCharge), 1.35);
    const firstAngle = initialCharge ? INITIAL_ANGLE : 0;
    const sign = Math.sign(currentCharge);
    left.setAttribute('transform', `translate(0 156) rotate(${angle / 2})`);
    right.setAttribute('transform', `translate(0 156) rotate(${-angle / 2})`);
    charge.setAttribute('fill', sign === 0 ? neutral : sign > 0 ? positive : negative);
    charge.textContent = chargeSymbols[sign];
    meterLabels[index].textContent = (index === 0 ? 'A' : 'B') + ' · ' + chargeLabels[sign];
    readings[index].value = Math.round(angle) + '°';
    readings[index].nextElementSibling.textContent = '接通前 ' + firstAngle + '°';
  });
  electrons.forEach((dot, index) => {
    const travel = (transfer - index * .09) / .55;
    const moving = approach === 1 && travel > 0 && travel < 1 && transfer < 1;
    dot.setAttribute('visibility', moving ? 'visible' : 'hidden');
    if (moving) dot.setAttribute('cx', String(fromA ? 205 + 370 * travel : 575 - 370 * travel));
  });
}

function electronDirection() {
  return setup.value === 'negative' ? '从 A 移向 B' : '从 B 移向 A';
}

function finish() {
  frame = 0;
  paint(1, 1);
  const result = setup.value === 'opposite'
    ? '两台原来带等量异种电荷，接通后都恢复中性，箔片合拢。'
    : 'A 的箔片收小，B 的箔片由闭合变为张开。电子的定向移动很快结束。';
  status.textContent = '电子' + electronDirection() + '。' + result;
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
      status.textContent = '接通了。沿着金属棒看，电子正在' + electronDirection() + '。';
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
  status.textContent = setup.value === 'opposite'
    ? 'A、B 带等量异种电荷，开始时两边的箔片都张开。'
    : '开始时 A 的箔片张开，B 的箔片闭合。先预测接通后哪一边会张开、哪一边会收小。';
}
reset.addEventListener('click', resetPair);
setup.addEventListener('change', resetPair);
resetPair();
