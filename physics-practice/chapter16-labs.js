'use strict';

const chapter16Labs = (() => {
  const materials = {
    copper: { name: '铜丝', resistivity: 0.017, color: '#b46840' },
    iron: { name: '铁丝', resistivity: 0.10, color: '#747d85' },
    manganin: { name: '锰铜丝', resistivity: 0.44, color: '#987245' },
    nichrome: { name: '镍铬合金丝', resistivity: 1.10, color: '#575e65' },
  };
  const names = { 59: '比较不同材料导线的电阻', 60: '练习使用滑动变阻器' };
  const equipment = {
    power: { name: '电源', pins: [['p+', '＋'], ['p-', '−']], single: true },
    switch: { name: '开关', pins: [['s1', '1'], ['s2', '2']] },
    lamp: { name: '小灯泡', pins: [['l1', '1'], ['l2', '2']] },
    ammeter: { name: '电流表', pins: [['a+', '＋'], ['a-', '−']] },
    voltmeter: { name: '电压表', pins: [['v+', '＋'], ['v-', '−']] },
    resistor: { name: '定值电阻', pins: [['d1', '1'], ['d2', '2']] },
  };
  const samples = {
    59: { name: '待测导线', pins: [['w1', '1'], ['w2', '2']], single: true },
    60: { name: '滑动变阻器', pins: [['rC', 'C'], ['rD', 'D'], ['rA', 'A'], ['rB', 'B']], single: true },
  };
  const layouts = {
    wide: { columns: 4, minRows: 2, base: ['power', 'switch', 'ammeter', null, 'lamp', 'sample', 'voltmeter'] },
    narrow: { columns: 2, minRows: 3, base: ['power', 'switch', 'lamp', 'sample', 'ammeter', 'voltmeter'] },
  };
  const defaultKinds = ['power', 'switch', 'ammeter', 'lamp', 'voltmeter', 'sample'];
  const lampOhms = 15;
  const fixedOhms = 10;
  const kit = (id, kind) => kind === 'sample' ? samples[id] : equipment[kind];

  function createDevice(id, kind, serial = 1) {
    const type = kit(id, kind);
    return {
      id: serial === 1 ? kind : kind + '-' + serial,
      kind, serial,
      name: type.name + (serial === 1 ? '' : ' ' + serial),
      pins: type.pins.map(([pin, label]) => [serial === 1 ? pin : pin + '-' + serial, label, pin]),
    };
  }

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
    const devices = defaultKinds.map(kind => createDevice(id, kind));
    return {
      id, devices,
      layouts: Object.fromEntries(Object.entries(layouts).map(([mode, config]) => [mode, {
        slots: Object.fromEntries(config.base.flatMap((kind, slot) => kind ? [[kind, slot]] : [])), positions: {},
      }])),
      leads: [], undo: [], pending: '', closedSwitches: new Set(),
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

  function sampleOhms(state) {
    return materials[state.material].resistivity * state.length / state.area;
  }

  function resistors(state) {
    return state.devices.flatMap(device => {
      const [a, b] = device.pins.map(([pin]) => pin);
      const branch = ohms => [[a, b, ohms, device.id]];
      switch (device.kind) {
        case 'lamp': return branch(lampOhms);
        case 'resistor': return branch(fixedOhms);
        case 'ammeter': return branch(0.05);
        case 'voltmeter': return branch(1e7);
        case 'switch': return state.closedSwitches.has(device.id) ? branch(0) : [];
        case 'sample': {
          if (state.id === 59) return branch(sampleOhms(state));
          const left = state.capacity * state.position / 100;
          return [[a, b, 0, 'slider'], ['rA', a, left, 'left'], [a, 'rB', state.capacity - left, 'right']];
        }
        default: return [];
      }
    });
  }

  function selectedMeter(state, kind) {
    const connected = new Set(state.leads.flat());
    const meters = state.devices.filter(device => device.kind === kind);
    return meters.find(device => device.pins.every(([pin]) => connected.has(pin))) ?? meters[0];
  }

  function solve(state) {
    if (!state.devices.some(device => device.kind === 'power')) return { status: 'unpowered', power: 0 };
    const roots = new Map(state.devices.flatMap(device => device.pins.map(([pin]) => [pin, pin])));
    const root = pin => {
      while (roots.get(pin) !== pin) pin = roots.get(pin);
      return pin;
    };
    const join = (a, b) => roots.set(root(a), root(b));
    for (const [a, b] of state.leads) join(a, b);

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
    const readings = Object.fromEntries(state.devices.flatMap(device => {
      const [a, b] = device.pins.map(([pin]) => pin);
      if (device.kind === 'voltmeter') return [[device.id, voltage(a, b)]];
      if (device.kind === 'ammeter') return [[device.id, currents[device.id] ?? 0]];
      if (device.kind === 'lamp') return [[device.id, (currents[device.id] ?? 0) ** 2 * lampOhms]];
      return [];
    }));
    return {
      status: supplyCurrent > 0.0001 ? 'live' : 'open',
      supplyCurrent, readings,
      current: readings[selectedMeter(state, 'ammeter')?.id],
      voltage: readings[selectedMeter(state, 'voltmeter')?.id],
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
    if (state.complete || result.status !== 'live' || Math.abs(result.current ?? 0) < epsilon) return false;
    const topology = [state.leads.map(pair => pairKey(...pair)).sort().join(','), [...state.closedSwitches].sort().join(',')].join('/');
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
    const { id: deviceId, kind, name, pins } = device;
    const meter = kind === 'ammeter' || kind === 'voltmeter';
    const rheostat = kind === 'sample' && id === 60;
    const visual = {
      power: apparatusImage('battery01'),
      switch: `<button class="lab-switch-toggle" data-lab-action="switch" type="button" aria-label="闭合开关" title="轻点开关，拖动可移动">${apparatusImage('switch01', 'data-switch-photo')}</button>`,
      lamp: `<div class="lab-bulb" aria-hidden="true">${apparatusImage('lamp01')}${apparatusImage('lamp11', 'data-lit-lamp')}<span></span></div>`,
      resistor: '<div class="lab-resistor-housing"><span></span></div>',
      sample: rheostat
        ? `${apparatusImage('rheostat')}<span class="lab-rheostat-plate" data-lab-display="capacity"></span>${apparatusImage('slider', '', 'lab-handle-art')}<input aria-label="滑动变阻器滑片" data-param="position" type="range" min="0" max="100" step="1">`
        : `${apparatusImage('specimen')}<div class="lab-wire-specimen"></div>`,
    };
    return `<section class="lab-device lab-${kind} ${meter ? 'lab-meter' : ''} ${kind === 'sample' ? (rheostat ? 'lab-rheostat' : 'lab-specimen') : ''}" data-device="${deviceId}" aria-label="${name}">
      <div class="lab-device-heading">
        <h3>${name}</h3>
        <button class="lab-device-remove" type="button" data-lab-action="remove-device" aria-label="移除${name}" title="移除${name}">×</button>
      </div>
      <div class="lab-hardware">
        ${meter ? `${apparatusImage('meter01')}<button class="lab-dial" type="button" data-lab-action="meter" aria-label="放大${name}表盘" title="轻点放大，拖动可移动"><canvas width="440" height="230" aria-hidden="true"></canvas></button>` : visual[kind]}
        <div class="lab-terminals">${pins.map(([pin, label, shape]) => `<button type="button" class="lab-terminal${kind === 'sample' ? ' lab-photo-terminal' : ''}" data-pin="${pin}" data-pin-type="${shape}" aria-label="${name} ${label}接线柱"><span>${label}</span></button>`).join('')}</div>
      </div>
      <div class="lab-instrument-value" data-device-reading></div>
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
          <div class="lab-bench-heading"><strong>接线台</strong><span>拖器材本体可移动，点两端或拖接线柱可接线。</span>${btn('projection','投屏模式')}</div>
          <div class="lab-equipment" role="group" aria-label="添加器材">
            <strong>添加器材</strong>
            ${[...Object.keys(equipment), 'sample'].map(kind => `<button type="button" class="button" data-lab-action="add-device" data-kind="${kind}" aria-label="添加${kit(id, kind).name}">＋ ${kit(id, kind).name}</button>`).join('')}
          </div>
          <div class="lab-board"><canvas aria-hidden="true"></canvas>${state.devices.map(device => deviceMarkup(device, id)).join('')}</div>
          <p class="lab-circuit-status" role="status"></p>
          <div class="lab-tools">${btn('undo','撤销操作')}${btn('clear','拆掉全部导线')}${btn('empty','清空台面')}${btn('example','接线示范')}</div>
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
            <div><dt data-meter-name="ammeter">电流表示数</dt><dd data-lab-display="ammeter"></dd></div>
            <div><dt data-meter-name="voltmeter">电压表示数</dt><dd data-lab-display="voltmeter"></dd></div>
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
    let pins, blocks;
    let layoutMode = 'wide';
    let boardRows;
    let cancelDrag;
    const equipmentButtons = [...panel.querySelectorAll('[data-kind]')];
    function indexDevices() {
      pins = new Map([...board.querySelectorAll('[data-pin]')].map(element => [element.dataset.pin, element]));
      blocks = new Map([...board.querySelectorAll('[data-device]')].map(element => [element.dataset.device, element]));
    }
    indexDevices();
    const sidebarValues = [...panel.querySelectorAll('[data-value]')];
    const status = panel.querySelector('.lab-circuit-status');
    const leadList = panel.querySelector('.lab-wire-list div');
    const rows = panel.querySelector('tbody');
    const journalNote = panel.querySelector('.lab-journal-note');
    const note = panel.querySelector('[data-lab-note]');
    const meterDialog = panel.querySelector('.lab-meter-dialog');
    const draw = canvas.getContext('2d');
    note.value = state.observation;
    for (const input of panel.querySelectorAll('[data-param]')) input.value = state[input.dataset.param];

    const display = (key, value) => {
      for (const output of panel.querySelectorAll(`[data-lab-display="${key}"]`)) output.textContent = value;
    };
    const saveCurrent = () => save(id, { rows: state.rows, observation: state.observation, complete: state.complete });
    const limit = (value, min, max) => Math.max(min, Math.min(max, value));
    const compact = value => Math.abs(value) < epsilon ? 0 : value;
    const pinLabel = pin => pins.get(pin)?.getAttribute('aria-label') ?? pin;
    const readout = (value, unit, digits, suppressed) => suppressed || value === undefined ? '—' : compact(value).toFixed(digits) + ' ' + unit;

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

    function devicePosition(deviceId) {
      const { slots, positions } = state.layouts[layoutMode];
      const { columns } = layouts[layoutMode];
      const slot = slots[deviceId];
      return positions[deviceId] ?? [(slot % columns + .5) / columns * 100, Math.floor(slot / columns) + .5];
    }

    function positionDevices() {
      for (const device of state.devices) {
        const [x, y] = devicePosition(device.id);
        const block = blocks.get(device.id);
        block.style.left = x + '%';
        block.style.top = y / boardRows * 100 + '%';
      }
      cancelAnimationFrame(wiringFrame);
      wiringFrame = requestAnimationFrame(showWireLines);
    }

    function fitBoard() {
      layoutMode = board.clientWidth <= 610 ? 'narrow' : 'wide';
      board.classList.toggle('lab-compact', layoutMode === 'narrow');
      const layout = state.layouts[layoutMode];
      const { columns, minRows } = layouts[layoutMode];
      boardRows = Math.max(minRows, ...Object.values(layout.slots).map(slot => Math.floor(slot / columns) + 1),
        ...Object.values(layout.positions).map(([, y]) => Math.ceil(y)));
      board.style.setProperty('--extra-rows', boardRows - minRows);
      positionDevices();
    }

    function rememberBench() {
      state.undo.push({
        devices: [...state.devices], leads: state.leads, closedSwitches: new Set(state.closedSwitches),
        layouts: structuredClone(state.layouts),
      });
    }

    function placeDevice(device) {
      state.devices.push(device);
      for (const [mode, config] of Object.entries(layouts)) {
        const layout = state.layouts[mode];
        const used = new Set(Object.values(layout.slots));
        for (const [x, y] of Object.values(layout.positions)) {
          const column = Math.min(config.columns - 1, Math.floor(x / 100 * config.columns));
          used.add(Math.floor(y) * config.columns + column);
        }
        let slot = 0;
        while (used.has(slot)) slot++;
        layout.slots[device.id] = slot;
      }
    }

    function syncEquipment() {
      cancelDrag?.();
      const desired = new Set(state.devices.map(device => device.id));
      for (const [name, block] of blocks) if (!desired.has(name)) block.remove();
      for (const device of state.devices) {
        if (!blocks.has(device.id)) board.insertAdjacentHTML('beforeend', deviceMarkup(device, id));
      }
      indexDevices();
      for (const input of board.querySelectorAll('[data-param]')) input.value = state[input.dataset.param];
      for (const button of equipmentButtons) {
        const kind = button.dataset.kind;
        const hasSingle = kit(id, kind).single && state.devices.some(device => device.kind === kind);
        button.disabled = !!hasSingle;
        button.title = hasSingle ? '已在台面上' : '';
      }
      state.pending = '';
      fitBoard();
      refreshWires();
      refreshMeasurements();
    }

    function refreshWires() {
      const connected = new Set(state.leads.flat());
      for (const [pin, element] of pins) {
        element.classList.toggle('connected', connected.has(pin));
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

    function meterReading(device) {
      const current = device.kind === 'ammeter';
      const value = result.readings?.[device.id];
      const protectedCircuit = result.status === 'short' || result.status === 'overload';
      if (current && Math.abs(value ?? 0) > state.ampRange) return '超量程';
      return readout(value ?? 0, current ? 'A' : 'V', current ? 3 : 2, protectedCircuit);
    }

    function refreshMeasurements() {
      result = solve(state);
      branch = branchUse(state);
      const overRange = state.devices.some(device => device.kind === 'ammeter' && Math.abs(result.readings?.[device.id] ?? 0) > state.ampRange);
      if (!overRange && observe(state, result, branch)) {
        saveCurrent();
      }
      const protectedCircuit = result.status === 'short' || result.status === 'overload';
      const sample = blocks.get('sample');
      const resistance = id === 59 ? sample ? sampleOhms(state) : null : branch.resistance;
      display('resistance', !sample ? '—' : resistance === null ? branch.name
        : `${id === 60 ? branch.name + ' · ' : ''}${resistance.toFixed(2)} Ω`);
      if (sample) {
        sample.style.setProperty('--slider-position', state.position);
        sample.style.setProperty('--material-color', materials[state.material].color);
        sample.style.setProperty('--sample-height', `${2 + state.area * 28}px`);
        const plate = sample.querySelector('[data-lab-display="capacity"]');
        if (plate) plate.textContent = state.capacity + ' Ω';
      }
      for (const kind of ['ammeter', 'voltmeter']) {
        const device = selectedMeter(state, kind);
        panel.querySelector(`[data-meter-name="${kind}"]`).textContent = (device?.name ?? equipment[kind].name) + '示数';
        display(kind, device ? meterReading(device) : '—');
      }
      for (const device of state.devices) {
        const block = blocks.get(device.id);
        const value = result.readings?.[device.id];
        const output = block.querySelector('[data-device-reading]');
        switch (device.kind) {
          case 'power': output.textContent = state.supply + ' V'; break;
          case 'sample': output.textContent = id === 59 ? materials[state.material].name : state.position + '%'; break;
          case 'resistor': output.textContent = fixedOhms + ' Ω'; break;
          case 'lamp': {
            const power = value ?? 0;
            block.style.setProperty('--brightness', limit(Math.sqrt(power / .6), 0, 1));
            output.textContent = power < .001 ? '熄灭' : power < .10 ? '微亮' : '发光';
            break;
          }
          case 'ammeter':
          case 'voltmeter': {
            const current = device.kind === 'ammeter';
            output.textContent = meterReading(device);
            meterFace(block.querySelector('.lab-dial canvas'), protectedCircuit ? null : value ?? 0,
              current ? state.ampRange : 6, current ? 'A' : 'V');
            break;
          }
          case 'switch': {
            const closed = state.closedSwitches.has(device.id);
            const toggle = block.querySelector('.lab-switch-toggle');
            toggle.setAttribute('aria-label', (closed ? '断开' : '闭合') + device.name);
            toggle.setAttribute('aria-pressed', String(closed));
            toggle.querySelector('[data-switch-photo]').src = `lab-apparatus/${closed ? 'switch11' : 'switch01'}.webp`;
            output.textContent = closed ? '已闭合' : '已断开';
            break;
          }
        }
      }

      const descriptions = {
        short: '电源短路。断开开关，检查电源正负极之间有没有被导线直接连通。',
        overload: '模拟保护已切断过大的电流。检查是否绕过了小灯泡，或把电流表直接接在电源两端。',
        unpowered: '台面上还没有电源。添加电源后，可以继续接线。',
        open: '主回路暂无电流。检查接线和开关状态。',
        live: '电路已通电。可调节器材或改变接法，观察电表和灯泡。',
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
      rememberBench();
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
      if (panel.querySelector('[data-lab-action="record"]').disabled) return;
      const resistance = id === 59 ? result.sampleResistance : branch.resistance;
      const supply = `电源 ${state.supply} V`;
      const conditions = !blocks.has('sample') ? supply : id === 59
        ? `${materials[state.material].name}，${state.length.toFixed(1)} m，${state.area.toFixed(2)} mm²，${supply}`
        : `${branch.name}，${state.capacity} Ω 档，滑片 ${state.position}%，${supply}`;
      const extraMeters = ['ammeter', 'voltmeter'].map(kind => selectedMeter(state, kind)).filter(device => device?.serial > 1);
      const meterNames = extraMeters.length ? `，读数取自${extraMeters.map(device => device.name).join('、')}` : '';
      const current = result.current === undefined ? '—' : compact(result.current).toFixed(3);
      const voltage = result.voltage === undefined ? '—' : compact(result.voltage).toFixed(2);
      state.rows.push({conditions: conditions + meterNames, current, voltage, resistance:resistance?.toFixed(2) ?? '—', note:''});
      const saved = saveCurrent();
      renderRows();
      journalNote.textContent = saved ? `已记录第 ${state.rows.length} 组。` : '本次记录已显示，当前浏览器无法保存。';
    }

    const actions = {
      projection() { setProjection(!panel.classList.contains('lab-projection')); },
      switch(button) {
        const name = button.closest('[data-device]').dataset.device;
        rememberBench();
        if (state.closedSwitches.has(name)) state.closedSwitches.delete(name);
        else state.closedSwitches.add(name);
        refreshMeasurements();
      },
      meter(button) {
        const name = button.closest('[data-device]').dataset.device;
        const device = state.devices.find(item => item.id === name);
        const current = device.kind === 'ammeter';
        const unit = current ? 'A' : 'V', full = current ? state.ampRange : 6;
        const value = result.status === 'short' || result.status === 'overload' ? null : result.readings?.[device.id] ?? 0;
        meterDialog.querySelector('h2').textContent = device.name + ' · 放大读数';
        meterDialog.querySelector('p').textContent = `中央为零，右偏为正，左偏为负。每小格 ${Number((full / 15).toFixed(2))} ${unit}。`;
        meterFace(meterDialog.querySelector('canvas'), value, full, unit);
        meterDialog.showModal();
      },
      'close-meter'() { meterDialog.close(); },
      clear() { if (state.leads.length) changeWires([]); },
      undo() {
        const snapshot = state.undo.pop();
        if (!snapshot) return;
        Object.assign(state, snapshot);
        syncEquipment();
      },
      'add-device'(button) {
        const kind = button.dataset.kind;
        let serial = 1;
        while (state.devices.some(device => device.kind === kind && device.serial === serial)) serial++;
        rememberBench();
        placeDevice(createDevice(id, kind, serial));
        syncEquipment();
      },
      'remove-device'(button) {
        const name = button.closest('[data-device]').dataset.device;
        const device = state.devices.find(item => item.id === name);
        const removed = new Set(device.pins.map(([pin]) => pin));
        rememberBench();
        state.devices = state.devices.filter(item => item !== device);
        state.leads = state.leads.filter(pair => pair.every(pin => !removed.has(pin)));
        state.closedSwitches.delete(name);
        for (const layout of Object.values(state.layouts)) {
          delete layout.slots[name];
          delete layout.positions[name];
        }
        syncEquipment();
        panel.querySelector(`[data-kind="${device.kind}"]`).focus({ preventScroll: true });
      },
      empty() {
        if (!state.devices.length) return;
        rememberBench();
        state.devices = [];
        state.leads = [];
        state.closedSwitches.clear();
        for (const layout of Object.values(state.layouts)) {
          layout.slots = {};
          layout.positions = {};
        }
        syncEquipment();
      },
      example() {
        rememberBench();
        for (const kind of defaultKinds) {
          if (!state.devices.some(device => device.id === kind)) placeDevice(createDevice(id, kind));
        }
        state.closedSwitches.clear();
        state.leads = demonstration(id);
        syncEquipment();
      },
      remove(button) { changeWires(state.leads.filter((_, index) => index !== Number(button.dataset.lead))); },
      record,
      continue() { if (hasCompleted()) next(); },
    };

    let suppressPointerClick = false;
    board.addEventListener('click', event => {
      if (!suppressPointerClick || event.detail === 0) return;
      suppressPointerClick = false;
      event.preventDefault();
      event.stopPropagation();
    }, { capture: true });
    panel.addEventListener('click', event => {
      const pin = event.target.closest('[data-pin]')?.dataset.pin;
      if (pin) {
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

    function changeParameter(event) {
      const input = event.target.closest('[data-param]');
      if (!input || (input.tagName === 'SELECT') !== (event.type === 'change')) return;
      const key = input.dataset.param;
      state[key] = key === 'material' ? input.value : Number(input.value);
      refreshMeasurements();
    }
    panel.addEventListener('input', changeParameter);
    panel.addEventListener('change', changeParameter);
    note.addEventListener('input', () => { state.observation = note.value; saveCurrent(); });

    board.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressPointerClick = false;
      const pin = event.target.closest('[data-pin]');
      const block = pin ? null : event.target.closest('[data-device]');
      if (!pin && (!block || event.target.closest('.lab-device-remove, input'))) return;
      cancelDrag?.();
      const pointer = event.pointerId, sx = event.clientX, sy = event.clientY;
      const start = board.getBoundingClientRect();
      const device = block?.dataset.device;
      const [x, y] = device ? devicePosition(device) : [0, 0];
      const grabX = sx - start.left - x * start.width / 100;
      const grabY = sy - start.top - y * start.height / boardRows;
      let dragged = false;
      const move = movement => {
        if (movement.pointerId !== pointer) return;
        if (!dragged) {
          if (Math.hypot(movement.clientX - sx, movement.clientY - sy) < 6) return;
          dragged = true;
          suppressPointerClick = true;
          board.setPointerCapture(pointer);
          if (block) {
            rememberBench();
            block.classList.add('lab-device-moving');
          }
        }
        if (pin) {
          dragLead = { pin: pin.dataset.pin, x: movement.clientX, y: movement.clientY };
          showWireLines();
          return;
        }
        const box = board.getBoundingClientRect();
        const deviceBox = block.getBoundingClientRect();
        const insetX = deviceBox.width / box.width * 50 + 1;
        const insetY = (deviceBox.height / 2 + 5) / box.height * boardRows;
        state.layouts[layoutMode].positions[device] = [
          limit((movement.clientX - box.left - grabX) / box.width * 100, insetX, 100 - insetX),
          limit((movement.clientY - box.top - grabY) / box.height * boardRows, insetY, boardRows - insetY),
        ];
        positionDevices();
      };
      function cleanup() {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', stop);
        window.removeEventListener('pointercancel', stop);
        board.removeEventListener('lostpointercapture', stop);
        if (board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
        block?.classList.remove('lab-device-moving');
        dragLead = null;
        cancelDrag = undefined;
      }
      function stop(up) {
        if (up.pointerId !== pointer || (up.type === 'lostpointercapture' && up.target !== board)) return;
        cleanup();
        showWireLines();
        if (!dragged || !pin || up.type !== 'pointerup') return;
        const target = document.elementFromPoint(up.clientX, up.clientY)?.closest('[data-pin]');
        if (target && board.contains(target)) connect(pin.dataset.pin, target.dataset.pin);
      }
      cancelDrag = cleanup;
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', stop);
      window.addEventListener('pointercancel', stop);
      board.addEventListener('lostpointercapture', stop);
    });
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(fitBoard) : null;
    observer?.observe(board);
    syncEquipment();
    renderRows();
    return {
      destroy: () => {
        cancelDrag?.();
        observer?.disconnect();
        cancelAnimationFrame(wiringFrame);
      },
    };
  }

  return { mount, complete, done, createState, demonstration, solve, branchUse, observe };
})();
