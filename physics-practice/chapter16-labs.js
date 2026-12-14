'use strict';

const chapter16Labs = (() => {
  const materials = {
    copper: { name: '铜丝', resistivity: 0.017, color: '#b46840' },
    iron: { name: '铁丝', resistivity: 0.10, color: '#747d85' },
    manganin: { name: '锰铜丝', resistivity: 0.44, color: '#987245' },
    nichrome: { name: '镍铬合金丝', resistivity: 1.10, color: '#575e65' },
  };
  const names = { 59: '比较不同材料导线的电阻', 60: '练习使用滑动变阻器' };
  const fixedDevices = [
    { id: 'power', name: '电源', pins: [['p+', '＋'], ['p-', '−']], at: [16.7, 26] },
    { id: 'switch', name: '开关', pins: [['s1', '1'], ['s2', '2']], at: [50, 26] },
    { id: 'ammeter', name: '电流表', pins: [['a+', '＋'], ['a-', '−']], at: [83.3, 26] },
    { id: 'lamp', name: '小灯泡', pins: [['l1', '1'], ['l2', '2']], at: [16.7, 72.3] },
    { id: 'voltmeter', name: '电压表', pins: [['v+', '＋'], ['v-', '−']], at: [83.3, 72.3] },
  ];
  const samples = {
    59: { id: 'sample', name: '待测导线', pins: [['w1', '1'], ['w2', '2']], at: [50, 72.3] },
    60: { id: 'sample', name: '滑动变阻器', pins: [['rC', 'C'], ['rD', 'D'], ['rA', 'A'], ['rB', 'B']], at: [50, 72.3] },
  };
  const leadColors = ['#a5302a', '#2e4e68', '#a2602c', '#30604c', '#673f70', '#383730'];
  const storagePrefix = 'sz-physics-chapter16-labs-v1-';
  const memory = new Map();
  const stateSessions = new Map();
  const epsilon = 1e-7;

  function read(id) {
    if (memory.has(id)) return memory.get(id);
    try {
      return JSON.parse(localStorage.getItem(storagePrefix + id) || '{}') || {};
    } catch {
      return {};
    }
  }

  function save(id, data) {
    memory.set(id, data);
    try {
      localStorage.setItem(storagePrefix + id, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  function createState(id, saved = {}) {
    const devices = [...fixedDevices, samples[id]];
    return {
      id, devices, pins: devices.flatMap(device => device.pins.map(([pin]) => pin)),
      layout: Object.fromEntries(devices.map(({id: device, at}) => [device, [...at]])),
      leads: [], undo: [], pending: '', power: false,
      supply: 3, ampRange: 0.6, material: 'copper', length: 1, area: 0.04, position: 100, capacity: 20,
      rows: Array.isArray(saved.rows) ? saved.rows : [],
      observation: typeof saved.observation === 'string' ? saved.observation : '',
      observed: new Map(), complete: saved.complete === true,
    };
  }

  function demonstration(id) {
    return [['p+', 's1'], ['s2', 'a+'], ['a-', 'l1'], ['l2', id === 59 ? 'w1' : 'rA'],
      [id === 59 ? 'w2' : 'rC', 'p-'], ['v+', id === 59 ? 'w1' : 'rA'], ['v-', id === 59 ? 'w2' : 'rC']];
  }

  function resistors(state) {
    const branches = [
      ['l1', 'l2', 15, 'lamp'],
      ['a+', 'a-', 0.05, 'ammeter'],
      ['v+', 'v-', 1e7, 'voltmeter'],
    ];
    if (state.id === 59) {
      branches.push(['w1', 'w2', materials[state.material].resistivity * state.length / state.area, 'sample']);
    } else {
      const left = state.capacity * state.position / 100;
      branches.push(['rA', 'rC', left, 'left'], ['rC', 'rB', state.capacity - left, 'right']);
    }
    return branches;
  }

  function solve(state) {
    const roots = new Map(state.pins.map(pin => [pin, pin]));
    const root = pin => {
      while (roots.get(pin) !== pin) pin = roots.get(pin);
      return pin;
    };
    const join = (a, b) => roots.set(root(a), root(b));
    for (const [a, b] of state.leads) join(a, b);
    if (state.power) join('s1', 's2');
    if (state.id === 60) join('rC', 'rD');

    const raw = resistors(state);
    for (const [a, b, ohms] of raw) if (ohms === 0) join(a, b);

    const positive = root('p+'), negative = root('p-');
    if (positive === negative) return { status: 'short' };

    const branches = raw.filter(([, , ohms]) => ohms > 0)
      .map(([a, b, ohms, label]) => [root(a), root(b), ohms, label]);
    const connected = new Set([positive, negative]);
    for (let size = 0; size !== connected.size;) {
      size = connected.size;
      for (const [a, b] of branches) {
        if (connected.has(a) || connected.has(b)) {
          connected.add(a);
          connected.add(b);
        }
      }
    }
    const unknown = [...connected].filter(pin => pin !== positive && pin !== negative);
    const indices = new Map(unknown.map((pin, i) => [pin, i]));
    const width = unknown.length;
    const matrix = unknown.map(() => new Array(width + 1).fill(0));
    function addBranch(a, b, ohms) {
      const i = indices.get(a);
      if (i === undefined || a === b) return;
      const j = indices.get(b), conductance = 1 / ohms;
      matrix[i][i] += conductance;
      if (j !== undefined) matrix[i][j] -= conductance;
      else if (b === positive) matrix[i][width] += conductance * state.supply;
    }
    for (const [a, b, ohms] of branches) {
      addBranch(a, b, ohms);
      addBranch(b, a, ohms);
    }
    // Solve the node-voltage equations by eliminating one unknown per row.
    const voltages = new Map([[positive, state.supply], [negative, 0]]);
    for (let column = 0; column < width; column++) {
      const row = matrix[column];
      const divisor = row[column];
      for (let j = column; j <= width; j++) row[j] /= divisor;
      for (let i = 0; i < width; i++) {
        if (i === column) continue;
        const scale = matrix[i][column];
        for (let j = column; j <= width; j++) matrix[i][j] -= scale * row[j];
      }
    }
    for (const [pin, i] of indices) voltages.set(pin, matrix[i][width]);

    const voltage = (a, b) => (voltages.get(root(a)) ?? 0) - (voltages.get(root(b)) ?? 0);
    const currents = {};
    let supplyCurrent = 0;
    for (const [a, b, ohms, label] of branches) {
      const current = ((voltages.get(a) ?? 0) - (voltages.get(b) ?? 0)) / ohms;
      currents[label] = current;
      if (a === positive) supplyCurrent += current;
      if (b === positive) supplyCurrent -= current;
    }
    if (supplyCurrent > 1.2) return { status: 'overload', supplyCurrent };
    return {
      status: supplyCurrent > 0.0001 ? 'live' : 'open',
      supplyCurrent, current: currents.ammeter,
      voltage: voltage('v+', 'v-'), power: (currents.lamp ?? 0) ** 2 * 15,
      sampleCurrent: Math.abs(currents.sample ?? 0), sampleResistance: raw.find(branch => branch[3] === 'sample')?.[2],
    };
  }

  function branchUse(state) {
    const used = new Set(state.leads.flat());
    const left = used.has('rA'), right = used.has('rB'), top = used.has('rC') || used.has('rD');
    if (top && left && !right) return { name: '左下 A ＋上端', resistance: state.capacity * state.position / 100, adjustable: true };
    if (top && right && !left) return { name: '右下 B ＋上端', resistance: state.capacity * (100 - state.position) / 100, adjustable: true };
    if (!top && left && right) return { name: '两个下接线柱', resistance: state.capacity, adjustable: false };
    if (!left && !right && used.has('rC') && used.has('rD')) return { name: '两个上接线柱', resistance: 0, adjustable: false };
    return { name: '未接全或多端接入', resistance: null, adjustable: false };
  }

  function observe(state, result, branch) {
    if (state.complete || result.status !== 'live' || Math.abs(result.current) < epsilon) return false;
    const topology = state.leads.map(pair => [...pair].sort().join(':')).sort().join(',');
    if (state.id === 59) {
      if (Math.abs(Math.abs(result.current) - result.sampleCurrent) > 0.0001 || result.sampleCurrent < 0.001) return false;
      const key = [topology, state.length, state.area, state.supply].join('/');
      const first = state.observed.get(key);
      state.observed.set(key, first ?? state.material);
      if (!first || first === state.material) return false;
    } else {
      if (!branch.adjustable) return false;
      const key = [topology, state.capacity, state.supply].join('/');
      const first = state.observed.get(key);
      state.observed.set(key, first ?? { position: state.position, current: result.current });
      if (!first || Math.abs(first.position - state.position) < 2 || Math.abs(first.current - result.current) < 0.001) return false;
    }
    state.complete = true;
    return true;
  }

  const field = (name, label, min, max, step, unit) => `<label class="lab-field"><span>${label}</span><output data-value="${name}"></output>
    <input type="range" min="${min}" max="${max}" step="${step}" data-param="${name}" aria-label="${label}"></label>`;
  const btn = (action, label, style = '') => `<button class="button ${style}" data-lab-action="${action}" type="button">${label}</button>`;
  const done = id => read(id).complete === true;
  const complete = () => [59, 60].every(done);
  const pairKey = (a, b) => [a, b].sort().join(':');

  function apparatusImage(name, hook = '', style = '') {
    return `<img class="lab-apparatus-photo ${style}" src="lab-apparatus/${name}.webp" alt="" draggable="false" ${hook}>`;
  }

  function meterFace(canvas, value, full, unit) {
    const context = canvas?.getContext('2d');
    if (!context) return;
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h * .85, radius = h * .61;
    const toPoint = (part, reach) => {
      const angle = part * Math.PI * .38;
      return [cx + Math.sin(angle) * reach, cy - Math.cos(angle) * reach];
    };
    function stroke(from, to, color, width) {
      context.beginPath();
      context.moveTo(...from);
      context.lineTo(...to);
      context.lineWidth = width;
      context.strokeStyle = color;
      context.stroke();
    }
    context.clearRect(0, 0, w, h);
    const dial = context.createLinearGradient(0, 0, 0, h);
    dial.addColorStop(0, '#faf7e9');
    dial.addColorStop(1, '#e9e2cd');
    context.fillStyle = dial;
    context.fillRect(0, 0, w, h);
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = '#2d3531';
    context.font = `600 ${h * .117}px system-ui, sans-serif`;
    for (let i = -15; i <= 15; i++) {
      const major = i % 5 === 0, part = i / 15;
      stroke(toPoint(part, radius * (major ? .78 : .88)), toPoint(part, radius), '#374039', major ? 2.6 : 1.2);
      if (major) {
        const label = Number((part * full).toFixed(2));
        context.fillText(String(label), ...toPoint(part, radius * 1.2));
      }
    }
    context.font = `700 ${h * .15}px system-ui, sans-serif`;
    context.fillText(unit, cx, cy - radius * .25);
    if (value !== null) stroke([cx, cy], toPoint(Math.max(-1, Math.min(1, value / full)), radius * .96), '#a9382b', 4);
    context.fillStyle = '#4b4940';
    context.beginPath();
    context.arc(cx, cy, h * .025, 0, 2 * Math.PI);
    context.fill();
  }

  function deviceMarkup(device, id) {
    const { id: kind, name, pins } = device;
    const meter = kind === 'ammeter' || kind === 'voltmeter';
    const rheostat = kind === 'sample' && id === 60;
    const visual = {
      power: apparatusImage('battery01'),
      switch: `<button class="lab-switch-toggle" data-lab-action="switch" type="button" aria-label="闭合开关">${apparatusImage('switch01', 'data-switch-photo')}</button>`,
      lamp: `<div class="lab-bulb" aria-hidden="true">${apparatusImage('lamp01')}${apparatusImage('lamp11', 'data-lit-lamp')}<span></span></div>`,
      sample: rheostat
        ? `${apparatusImage('rheostat')}<span class="lab-rheostat-plate" data-lab-display="capacity"></span>${apparatusImage('slider', '', 'lab-handle-art')}<input aria-label="滑动变阻器滑片" data-param="position" type="range" min="0" max="100" step="1">`
        : `${apparatusImage('specimen')}<div class="lab-wire-specimen"></div>`,
    };
    const display = kind === 'power' ? 'supply' : kind === 'sample' ? (rheostat ? 'position' : 'sample') : kind;
    return `<section class="lab-device lab-${kind} ${meter ? 'lab-meter' : ''} ${kind === 'sample' ? (rheostat ? 'lab-rheostat' : 'lab-specimen') : ''}" data-device="${kind}" aria-label="${name}">
      <h3 data-lab-drag>${name}</h3>
      <div class="lab-hardware" data-lab-drag>
        ${meter ? `${apparatusImage('meter01')}<button class="lab-dial" type="button" data-lab-action="meter" data-meter="${kind}" aria-label="放大${name}表盘"><canvas width="440" height="230" aria-hidden="true"></canvas></button>` : visual[kind]}
        <div class="lab-terminals">${pins.map(([pin, label]) => `<button type="button" class="lab-terminal${kind === 'sample' ? ' lab-photo-terminal' : ''}" data-pin="${pin}" aria-label="${name} ${label}接线柱"><span>${label}</span></button>`).join('')}</div>
      </div>
      <div class="lab-instrument-value" data-lab-display="${display}"></div>
    </section>`;
  }

  function mount(container, id, next) {
    const state = stateSessions.get(id) ?? createState(id, read(id));
    stateSessions.set(id, state);
    const hasCompleted = () => [59, 60].every(lab => lab === id ? state.complete : done(lab));
    const challenge = id === 59
      ? '保持导线长度和粗细相同，换两种材料，各通电测一次。'
      : '接一上一下两个接线柱，再拖滑片，观察两处位置的电流。';
    const question = id === 59 ? '哪两组只改了材料？你看到了什么？' : '滑片往哪边移，接入阻值变大？电流和亮度呢？';
    let result, branch, wiringFrame, dragLead;
    container.innerHTML = `<section class="chapter16-lab" aria-labelledby="ch16-lab-title">
      <div class="lab-page-head">
        <div><p class="lab-path">第16章 · 先做实验</p><h1 id="ch16-lab-title">${id} 号 · ${names[id]}</h1><p>${challenge}</p></div>
        <a class="button" href="#chapter-16">返回第16章</a>
      </div>
      <div class="lab-tabs" role="navigation" aria-label="课前实验">
        ${[59,60].map(lab => `<a href="#experiment-${lab}" ${lab === id ? 'aria-current="page"' : ''}>${lab} 号 · ${names[lab]} <span data-lab-done="${lab}"></span></a>`).join('')}
      </div>
      <div class="lab-layout">
        <div class="lab-bench">
          <div class="lab-bench-heading"><strong>接线台</strong><span>点两端或拖动接线柱接线，拖器材名称可调整摆放。</span>${btn('projection','投屏模式')}</div>
          <div class="lab-board"><canvas aria-hidden="true"></canvas>${state.devices.map(device => deviceMarkup(device, id)).join('')}</div>
          <p class="lab-circuit-status" role="status"></p>
          <div class="lab-tools">${btn('undo','撤销接线')}${btn('clear','拆掉全部导线')}${btn('example','接线示范')}</div>
          <details class="lab-wire-list"><summary>查看或拆除单根导线</summary><div></div></details>
        </div>
        <aside class="lab-settings" aria-label="实验控制">
          <h2>调节条件</h2>
          <label class="lab-field"><span>电源电压</span><select data-param="supply" aria-label="电源电压">
            ${[1.5,3,4.5,6].map(v=>`<option value="${v}">${v} V</option>`).join('')}</select></label>
          <label class="lab-field"><span>电流表量程</span><select data-param="ampRange"><option value="0.6">0.6 A</option><option value="3">3 A</option></select></label>
          ${id === 59 ? `<label class="lab-field"><span>导线材料</span><select data-param="material">
            ${Object.entries(materials).map(([value,material])=>`<option value="${value}">${material.name}</option>`).join('')}</select></label>
            ${field('length','导线长度',.2,3,.1,'m')}${field('area','导线横截面积',.02,.30,.01,'mm²')}`
          : `<label class="lab-field"><span>变阻器规格</span><select data-param="capacity">
            ${[10,20,50].map(v=>`<option value="${v}">${v} Ω</option>`).join('')}</select></label>`}
          <dl class="lab-readings">
            <div><dt>电流表示数</dt><dd data-lab-display="ammeter"></dd></div>
            <div><dt>电压表示数</dt><dd data-lab-display="voltmeter"></dd></div>
            <div><dt>模型计算</dt><dd data-lab-display="resistance"></dd></div>
          </dl>
          <p class="lab-model">低压模拟。小灯泡按定值电阻计算，亮暗随功率变化。</p>
          ${btn('record','记录这一组','primary')}
        </aside>
      </div>
      <section class="lab-journal" aria-labelledby="lab-journal-title">
        <h2 id="lab-journal-title">实验记录</h2>
        <p class="lab-journal-note" role="status"></p>
        <div class="lab-table"><table><thead><tr><th>组次</th><th>实验条件</th><th>电流表 / A</th><th>电压表 / V</th><th>模型电阻 / Ω</th><th>我的观察</th><th>操作</th></tr></thead><tbody></tbody></table></div>
        <label class="lab-observation"><span>${question}</span><textarea rows="2" data-lab-note></textarea></label>
      </section>
      <div class="lab-finish">
        <p role="status" data-lab-display="completion"></p>
        <div>${id === 59 ? '<a class="button" href="#experiment-60">去做 60 号实验</a>' : '<a class="button" href="#experiment-59">回到 59 号实验</a>'}
          ${btn('continue','开始第16章刷题','primary')}</div>
      </div>
      <dialog class="lab-meter-dialog" aria-labelledby="lab-meter-title">
        <h2 id="lab-meter-title"></h2>
        <canvas width="660" height="330" aria-hidden="true"></canvas>
        <p></p>
        ${btn('close-meter','关闭表盘')}
      </dialog>
    </section>`;

    const panel = container.querySelector('.chapter16-lab');
    const board = panel.querySelector('.lab-board');
    const canvas = board.querySelector('canvas');
    const projectionButton = panel.querySelector('[data-lab-action="projection"]');
    projectionButton.setAttribute('aria-pressed', 'false');
    function setProjection(active) {
      panel.classList.toggle('lab-projection', active);
      projectionButton.textContent = active ? '退出投屏' : '投屏模式';
      projectionButton.setAttribute('aria-pressed', String(active));
      if (active) panel.scrollTop = 0;
    }
    function exitProjection(event) {
      if (event.key === 'Escape' && !event.defaultPrevented && !panel.querySelector('dialog[open]')) {
        setProjection(false);
      }
    }
    panel.addEventListener('keydown', exitProjection);
    const pins = new Map([...panel.querySelectorAll('[data-pin]')].map(element => [element.dataset.pin, element]));
    const blocks = new Map([...panel.querySelectorAll('[data-device]')].map(element => [element.dataset.device, element]));
    const controls = [...panel.querySelectorAll('[data-param]')];
    const sidebarValues = [...panel.querySelectorAll('[data-value]')];
    const status = panel.querySelector('.lab-circuit-status');
    const leadList = panel.querySelector('.lab-wire-list div');
    const rows = panel.querySelector('tbody');
    const journalNote = panel.querySelector('.lab-journal-note');
    const note = panel.querySelector('[data-lab-note]');
    const meterDialog = panel.querySelector('.lab-meter-dialog');
    const draw = canvas.getContext('2d');
    note.value = state.observation;
    for (const input of controls) input.value = state[input.dataset.param];

    const display = (key, value) => {
      for (const output of panel.querySelectorAll(`[data-lab-display="${key}"]`)) output.textContent = value;
    };
    const saveCurrent = () => save(id, { rows: state.rows, observation: state.observation, complete: state.complete });
    const limit = (value, min, max) => Math.max(min, Math.min(max, value));
    const compact = value => Math.abs(value) < epsilon ? 0 : value;
    const pinLabel = pin => pins.get(pin)?.getAttribute('aria-label') ?? pin;
    const readout = (value, unit, digits, suppressed) => suppressed ? '—' : compact(value).toFixed(digits) + ' ' + unit;

    function showWireLines() {
      if (!draw || !board.isConnected) return;
      const box = board.getBoundingClientRect(), scale = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(box.width * scale) || canvas.height !== Math.round(box.height * scale)) {
        canvas.width = Math.round(box.width * scale);
        canvas.height = Math.round(box.height * scale);
      }
      draw.setTransform(scale, 0, 0, scale, 0, 0);
      draw.clearRect(0, 0, box.width, box.height);
      draw.lineCap = 'round';
      const position = pin => {
        const rect = pins.get(pin).getBoundingClientRect();
        return [rect.left + rect.width / 2 - box.left, rect.top + rect.height / 2 - box.top];
      };
      state.leads.forEach(([a, b], index) => {
        const [ax, ay] = position(a), [bx, by] = position(b);
        const drop = Math.min(38, 12 + Math.abs(ax - bx) / 12);
        draw.beginPath();
        draw.moveTo(ax, ay);
        draw.bezierCurveTo(ax, ay + drop, bx, by + drop, bx, by);
        draw.strokeStyle = '#46302166';
        draw.lineWidth = 8;
        draw.stroke();
        draw.strokeStyle = leadColors[index % leadColors.length];
        draw.lineWidth = 5.4;
        draw.stroke();
        draw.strokeStyle = '#fff1cb3d';
        draw.lineWidth = 1.1;
        draw.stroke();
        for (const [x, y] of [[ax, ay], [bx, by]]) {
          draw.beginPath();
          draw.arc(x, y, 4.4, 0, Math.PI * 2);
          draw.fillStyle = '#222522';
          draw.fill();
        }
      });
      if (dragLead) {
        const [x, y] = position(dragLead.pin);
        draw.beginPath();
        draw.moveTo(x, y);
        draw.lineTo(dragLead.x - box.left, dragLead.y - box.top);
        draw.strokeStyle = '#397b9c';
        draw.lineWidth = 2.5;
        draw.setLineDash([5, 4]);
        draw.stroke();
        draw.setLineDash([]);
      }
    }

    function positionDevices() {
      for (const [name, [x, y]] of Object.entries(state.layout)) {
        const block = blocks.get(name);
        block.style.left = x + '%';
        block.style.top = y + '%';
      }
      cancelAnimationFrame(wiringFrame);
      wiringFrame = requestAnimationFrame(showWireLines);
    }

    function fitBoard() {
      const compactBoard = board.clientWidth <= 610;
      if (state.compactBoard !== compactBoard) {
        state.compactBoard = compactBoard;
        board.classList.toggle('lab-compact', compactBoard);
        const smallPositions = { power: [26, 17], switch: [74, 17], lamp: [26, 48], sample: [74, 48], ammeter: [26, 80], voltmeter: [74, 80] };
        state.layout = Object.fromEntries(state.devices.map(device => [device.id, [...(compactBoard ? smallPositions[device.id] : device.at)]]));
      } else {
        board.classList.toggle('lab-compact', compactBoard);
      }
      positionDevices();
    }

    function refreshWires() {
      for (const [pin, element] of pins) {
        element.classList.toggle('connected', state.leads.flat().includes(pin));
        element.classList.toggle('pending', state.pending === pin);
        element.setAttribute('aria-pressed', String(state.pending === pin));
      }
      leadList.replaceChildren();
      if (!state.leads.length) leadList.textContent = '还没有导线。';
      state.leads.forEach(([a, b], i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'lab-remove-lead';
        button.dataset.labAction = 'remove';
        button.dataset.lead = String(i);
        button.textContent = `拆线 ${i + 1} · ${pinLabel(a)} ↔ ${pinLabel(b)}`;
        button.style.setProperty('--lead-color', leadColors[i % leadColors.length]);
        leadList.append(button);
      });
      positionDevices();
    }

    function refreshMeasurements() {
      result = solve(state);
      branch = branchUse(state);
      const overRange = Math.abs(result.current) > state.ampRange;
      if (!overRange && observe(state, result, branch)) {
        saveCurrent();
      }
      const protectedCircuit = result.status === 'short' || result.status === 'overload';
      const ammeter = overRange ? '超量程' : readout(result.current, 'A', 3, protectedCircuit);
      const voltmeter = readout(result.voltage, 'V', 2, protectedCircuit);
      const resistance = id === 59 ? result.sampleResistance ?? resistors(state).at(-1)[2] : branch.resistance;
      display('supply', state.supply + ' V');
      display('ammeter', ammeter);
      display('voltmeter', voltmeter);
      display('lamp', protectedCircuit || result.power < .001 ? '熄灭' : result.power < .10 ? '微亮' : '发光');
      display('switch', state.power ? '已闭合' : '已断开');
      display('sample', materials[state.material].name);
      display('position', state.position + '%');
      display('capacity', state.capacity + ' Ω');
      display('resistance', resistance === null ? branch.name : `${id === 60 ? branch.name + ' · ' : ''}${resistance.toFixed(2)} Ω`);
      blocks.get('lamp').style.setProperty('--brightness', protectedCircuit ? 0 : limit(Math.sqrt(result.power / .6), 0, 1));
      const sample = blocks.get('sample');
      sample.style.setProperty('--slider-position', state.position);
      sample.style.setProperty('--material-color', materials[state.material].color);
      sample.style.setProperty('--sample-height', `${2 + state.area * 28}px`);
      for (const [name, value, max, unit] of [['ammeter',result.current,state.ampRange,'A'],['voltmeter',result.voltage,6,'V']]) {
        meterFace(blocks.get(name).querySelector('.lab-dial canvas'), protectedCircuit ? null : value, max, unit);
      }

      const power = panel.querySelector('.lab-switch-toggle');
      power.classList.toggle('is-closed', state.power);
      power.setAttribute('aria-label', state.power ? '断开开关' : '闭合开关');
      power.setAttribute('aria-pressed', String(state.power));
      power.querySelector('[data-switch-photo]').src = `lab-apparatus/${state.power ? 'switch11' : 'switch01'}.webp`;
      const descriptions = {
        short: '电源短路。断开开关，检查电源正负极之间有没有被导线直接连通。',
        overload: '模拟保护已切断过大的电流。检查是否绕过了小灯泡，或把电流表直接接在电源两端。',
        open: state.power ? '目前没有明显的主回路电流。沿电源正极检查，能否通过用电器回到负极？' : '开关已断开。接好线后，点开关观察读数。',
        live: state.power ? '主回路有电流。移动滑片或改变待测导线，观察电表。' : '开关断开时仍有电流。看看是否有导线绕过了开关。',
      };
      status.textContent = state.pending ? `已选 ${pinLabel(state.pending)}，再选另一个接线柱。`
        : overRange ? '电流表超量程。可换大量程，或者改变电路，让电流减小。' : descriptions[result.status];
      status.classList.toggle('lab-warning', !state.pending && (protectedCircuit || overRange));
      panel.querySelector('[data-lab-action="record"]').disabled = result.status !== 'live' || overRange;
      panel.querySelector('[data-lab-action="continue"]').disabled = !hasCompleted();
      display('completion', hasCompleted() ? '两个实验都已操作，可以开始刷题。'
        : state.complete ? '本实验已完成，可以继续另一个实验。'
        : '先动手比较两组条件，就能完成这项实验。');
      for (const mark of panel.querySelectorAll('[data-lab-done]')) {
        const lab = Number(mark.dataset.labDone);
        mark.textContent = (lab === id ? state.complete : done(lab)) ? '已完成' : '待操作';
      }
      for (const field of sidebarValues) {
        field.textContent = field.dataset.value === 'length' ? state.length.toFixed(1) + ' m' : state.area.toFixed(2) + ' mm²';
      }
    }

    function changeWires(leads) {
      state.undo.push(state.leads);
      state.leads = leads;
      state.pending = '';
      refreshWires();
      refreshMeasurements();
    }

    function connect(a, b) {
      if (a === b || !pins.has(a) || !pins.has(b)) return;
      const key = pairKey(a, b);
      const index = state.leads.findIndex(([p, q]) => pairKey(p, q) === key);
      changeWires(index >= 0 ? state.leads.filter((_,i) => index !== i) : [...state.leads, [a,b]]);
    }

    function renderRows() {
      rows.replaceChildren();
      if (!state.rows.length) {
        const cell = rows.insertRow().insertCell();
        cell.colSpan = 7;
        cell.textContent = '通电后，可以记下当前读数，留给下一组作比较。';
        return;
      }
      state.rows.forEach((record, index) => {
        const row = rows.insertRow();
        for (const value of [index + 1, record.conditions, record.current, record.voltage, record.resistance]) row.insertCell().textContent = value;
        const observation = document.createElement('input');
        observation.value = record.note || '';
        observation.setAttribute('aria-label', `第 ${index + 1} 组观察`);
        observation.addEventListener('input', () => { record.note = observation.value; saveCurrent(); });
        row.insertCell().append(observation);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '删除';
        remove.className = 'button';
        remove.addEventListener('click', () => { state.rows.splice(index, 1); saveCurrent(); renderRows(); });
        row.insertCell().append(remove);
      });
    }

    function record() {
      if (result.status !== 'live') return;
      const resistance = id === 59 ? result.sampleResistance : branch.resistance;
      const conditions = id === 59
        ? `${materials[state.material].name}，${state.length.toFixed(1)} m，${state.area.toFixed(2)} mm²，电源 ${state.supply} V`
        : `${branch.name}，${state.capacity} Ω 档，滑片 ${state.position}%，电源 ${state.supply} V`;
      state.rows.push({conditions, current:compact(result.current).toFixed(3), voltage:compact(result.voltage).toFixed(2), resistance:resistance?.toFixed(2) ?? '—', note:''});
      const saved = saveCurrent();
      renderRows();
      journalNote.textContent = saved ? `已记录第 ${state.rows.length} 组。` : '本次记录已显示，当前浏览器无法保存。';
    }

    const actions = {
      projection() { setProjection(!panel.classList.contains('lab-projection')); },
      switch() { state.power = !state.power; refreshMeasurements(); },
      meter(button) {
        const current = button.dataset.meter === 'ammeter';
        const unit = current ? 'A' : 'V', full = current ? state.ampRange : 6;
        const value = result.status === 'short' || result.status === 'overload' ? null : current ? result.current : result.voltage;
        meterDialog.querySelector('h2').textContent = current ? '电流表 · 放大读数' : '电压表 · 放大读数';
        meterDialog.querySelector('p').textContent = `中央为零，右偏为正，左偏为负。每小格 ${Number((full / 15).toFixed(2))} ${unit}。`;
        meterFace(meterDialog.querySelector('canvas'), value, full, unit);
        meterDialog.showModal();
      },
      'close-meter'() { meterDialog.close(); },
      clear() { if (state.leads.length) changeWires([]); },
      undo() {
        if (!state.undo.length) return;
        state.leads = state.undo.pop();
        state.pending = '';
        refreshWires();
        refreshMeasurements();
      },
      example() {
        state.power = false;
        changeWires(demonstration(id));
      },
      remove(button) { changeWires(state.leads.filter((_, index) => index !== Number(button.dataset.lead))); },
      record,
      continue() { if (hasCompleted()) next(); },
    };

    let lastDrag = 0;
    panel.addEventListener('click', event => {
      const pin = event.target.closest('[data-pin]')?.dataset.pin;
      if (pin) {
        if (performance.now() - lastDrag < 240) return;
        if (state.pending && state.pending !== pin) connect(state.pending, pin);
        else {
          state.pending = state.pending === pin ? '' : pin;
          refreshWires();
          refreshMeasurements();
        }
      }
      const button = event.target.closest('[data-lab-action]');
      if (button) actions[button.dataset.labAction]?.(button);
    });

    for (const input of controls) {
      input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', () => {
        const key = input.dataset.param;
        state[key] = key === 'material' ? input.value : Number(input.value);
        refreshMeasurements();
      });
    }
    note.addEventListener('input', () => { state.observation = note.value; saveCurrent(); });

    board.addEventListener('pointerdown', event => {
      const title = event.target.closest('[data-lab-drag]');
      const pin = event.target.closest('[data-pin]');
      if (!title && !pin || event.button !== 0) return;
      if (!pin && event.target.closest('button,input')) return;
      const pointer = event.pointerId, sx = event.clientX, sy = event.clientY;
      const device = title?.closest('[data-device]')?.dataset.device;
      const original = device ? [...state.layout[device]] : null;
      let dragged = false;
      const move = movement => {
        if (movement.pointerId !== pointer) return;
        const dx = movement.clientX - sx, dy = movement.clientY - sy;
        if (Math.hypot(dx, dy) < 6 && !dragged) return;
        dragged = true;
        if (!device) {
          dragLead = { pin: pin.dataset.pin, x: movement.clientX, y: movement.clientY };
          showWireLines();
          return;
        }
        const box = board.getBoundingClientRect();
        const deviceBox = blocks.get(device).getBoundingClientRect();
        const insetX = deviceBox.width / box.width * 50 + 1;
        const insetY = deviceBox.height / box.height * 50 + 1;
        state.layout[device] = [
          limit(original[0] + dx / box.width * 100, insetX, 100 - insetX),
          limit(original[1] + dy / box.height * 100, insetY, 100 - insetY),
        ];
        positionDevices();
      };
      const stop = up => {
        if (up.pointerId !== pointer) return;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', stop);
        window.removeEventListener('pointercancel', stop);
        dragLead = null;
        showWireLines();
        if (!dragged || !pin || up.type !== 'pointerup') return;
        lastDrag = performance.now();
        const target = document.elementFromPoint(up.clientX, up.clientY)?.closest('[data-pin]');
        if (target && board.contains(target)) connect(pin.dataset.pin, target.dataset.pin);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', stop);
      window.addEventListener('pointercancel', stop);
    });
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(fitBoard) : null;
    observer?.observe(board);
    fitBoard();
    renderRows();
    refreshWires();
    refreshMeasurements();
    return {
      destroy: () => {
        observer?.disconnect();
        cancelAnimationFrame(wiringFrame);
      },
    };
  }

  return { mount, complete, done, createState, demonstration, solve, branchUse, observe };
})();
