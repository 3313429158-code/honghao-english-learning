'use strict';

const chapter17Labs = (() => {
  const materials = {
    copper: { name: '铜丝', resistivity: 0.017, color: '#b46840' },
    iron: { name: '铁丝', resistivity: 0.10, color: '#747d85' },
    manganin: { name: '锰铜丝', resistivity: 0.44, color: '#987245' },
    nichrome: { name: '镍铬合金丝', resistivity: 1.10, color: '#575e65' },
  };
  const names = { 61: '探究电流与电压的关系', 62: '探究电流与电阻的关系' };
  const equipment = {
    power: { name: '电源', pins: [['p+', '＋'], ['p-', '−']], single: true },
    switch: { name: '开关', pins: [['s1', '1'], ['s2', '2']] },
    lamp: { name: '小灯泡', pins: [['l1', '1'], ['l2', '2']] },
    ammeter: { name: '电流表', pins: [['a+', '＋'], ['a-', '−']] },
    voltmeter: { name: '电压表', pins: [['v+', '＋'], ['v-', '−']] },
    resistor: { name: '定值电阻', pins: [['d1', '1'], ['d2', '2']] },
  };
  const samples = {
    61: { name: '滑动变阻器', pins: [['rC', 'C'], ['rD', 'D'], ['rA', 'A'], ['rB', 'B']], single: true },
    62: { name: '滑动变阻器', pins: [['rC', 'C'], ['rD', 'D'], ['rA', 'A'], ['rB', 'B']], single: true },
  };
  const layouts = {
    wide: { columns: 4, minRows: 2, base: ['power', 'switch', 'ammeter', null, 'resistor', 'sample', 'voltmeter'] },
    narrow: { columns: 2, minRows: 3, base: ['power', 'switch', 'resistor', 'sample', 'ammeter', 'voltmeter'] },
  };
  const defaultKinds = ['power', 'switch', 'ammeter', 'resistor', 'voltmeter', 'sample'];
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
  const storagePrefix = 'sz-physics-chapter17-labs-v1-';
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
      supply: 3, ampRange: 0.6, voltRange: 3, fixed: id === 61 ? 10 : 5, target: 2, material: 'copper', length: 1, area: 0.04, position: 100, capacity: 20, mode: 'guided',
      rows: Array.isArray(saved.rows) ? saved.rows : [],
      observation: typeof saved.observation === 'string' ? saved.observation : '',
      observed: new Map(), complete: saved.complete === true, score: saved.score??null,
    };
  }

  function demonstration(id) {
    return [['p+', 's1'], ['s2', 'a+'], ['a-', 'd1'], ['d2', 'rA'], ['rC', 'p-'], ['v+', 'd1'], ['v-', 'd2']];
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
        case 'resistor': return branch(device.id === 'resistor' ? state.fixed : fixedOhms);
        case 'ammeter': return branch(0.000001);
        case 'voltmeter': return branch(1e9);
        case 'switch': return state.closedSwitches.has(device.id) ? branch(0) : [];
        case 'sample': {
          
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
       if (device.kind === 'resistor') return [[device.id, voltage(a,b)]];
      return [];
    }));
    const conductorEdges = [...state.leads.map(([a,b],i)=>({a,b,i})), ...raw.filter(([, ,ohms])=>ohms===0).map(([a,b])=>({a,b,i:-1}))];
    const injection = new Map([...roots.keys()].map(pin=>[pin,0]));
    for (const [a,b,ohms,label] of raw) if(ohms>0) {
      const c=currents[label]??0; injection.set(a,injection.get(a)-c); injection.set(b,injection.get(b)+c);
    }
    injection.set('p+',injection.get('p+')+supplyCurrent); injection.set('p-',injection.get('p-')-supplyCurrent);
    const adjacency=new Map([...roots.keys()].map(pin=>[pin,[]]));
    for(const e of conductorEdges){adjacency.get(e.a).push([e.b,e]);adjacency.get(e.b).push([e.a,e]);}
    const visited=new Set(), wireCurrents=new Array(state.leads.length).fill(0);
    const walk=(pin)=>{visited.add(pin);let sum=injection.get(pin)||0;for(const [other,e] of adjacency.get(pin)){if(visited.has(other))continue;const subtotal=walk(other);if(e.i>=0)wireCurrents[e.i]=(pin===e.a?-subtotal:subtotal);sum+=subtotal;}return sum;};
    for(const pin of roots.keys())if(!visited.has(pin))walk(pin);
    const resistorVoltage=roots.has('d1')&&roots.has('d2')?voltage('d1','d2'):null;
    const resistorCurrent=currents.resistor??null;
    const am=selectedMeter(state,'ammeter'), vm=selectedMeter(state,'voltmeter');
    const vPins=vm?.pins.map(([pin])=>root(pin))??[];
    const vAcross=roots.has('d1')&&roots.has('d2')&&vPins.length===2&&root('d1')!==root('d2')&&vPins.includes(root('d1'))&&vPins.includes(root('d2'));
    const aSeries=am&&resistorCurrent!==null&&Math.abs(resistorCurrent)>0.0001&&Math.abs(Math.abs(readings[am.id]??0)-Math.abs(resistorCurrent))<0.00001;
    const loadCurrents=state.devices.filter(d=>['lamp','resistor'].includes(d.kind)).map(d=>Math.abs(currents[d.id]??0)).filter(c=>c>0.0001);
    const topology=loadCurrents.length>1?(loadCurrents.every(c=>Math.abs(c-Math.abs(supplyCurrent))<0.00001)?'串联负载':'并联或混联负载'):'单负载回路';
    return {
      resistorVoltage,resistorCurrent,vAcross,aSeries,wireCurrents,topology,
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

  function checked(state,result,branch) {
    const reasons=[];
    if(result.status!=='live')reasons.push('电路未正常通电');
    if(!result.aSeries)reasons.push('电流表未正确测定值电阻电流');
    if(!result.vAcross)reasons.push('电压表未并联在定值电阻两端');
    if((result.current??0)<=0||(result.voltage??0)<=0)reasons.push('电表极性反接或无有效读数');
    if(Math.abs(result.current??0)>state.ampRange||Math.abs(result.voltage??0)>state.voltRange)reasons.push('电表超量程');
    if(!state.devices.some(d=>d.id==='sample'))reasons.push('缺少滑动变阻器');
    if(!branch.adjustable)reasons.push('滑动变阻器未按一上一下接法接入');
    if(state.id===61){
      const reference=state.rows.find(row=>row.valid)?.fixed;
      if(reference!==undefined&&reference!==state.fixed)reasons.push('定值电阻已改变');
    }else if(Math.abs((result.voltage??0)-state.target)>.051)reasons.push('未恢复目标电压（允许偏差 ±0.05 V）');
    const ref=state.rows.find(row=>row.valid)?.target;
    if(state.id===62&&ref!==undefined&&ref!==state.target)reasons.push('目标电压已改变');
    return {valid:!reasons.length,reasons};
  }
  function evidence(state,assessment=false){
    const rows=state.rows.filter(row=>row.valid&&(!assessment||row.mode==='assessment'));
    const distinct=new Set(rows.map(row=>state.id===61?Math.round(Number(row.voltage)*20):row.fixed));
    return Math.min(5,distinct.size);
  }
  function observe(){return false;}

  const field = (name, label, min, max, step, unit) => `<label class="lab-field"><span>${label}</span><output data-value="${name}"></output>
    <input type="range" min="${min}" max="${max}" step="${step}" data-param="${name}" aria-label="${label}"></label>`;
  const btn = (action, label, style = '') => `<button class="button ${style}" data-lab-action="${action}" type="button">${label}</button>`;
  const done = id => read(id).complete === true;
  const complete = () => [61, 62].every(done);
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
    const rheostat = kind === 'sample';
    const visual = {
      power: apparatusImage('battery01'),
      switch: `<button class="lab-switch-toggle" data-lab-action="switch" type="button" aria-label="闭合开关" title="轻点开关，拖动可移动">${apparatusImage('switch01', 'data-switch-photo')}</button>`,
      lamp: `<div class="lab-bulb" aria-hidden="true">${apparatusImage('lamp01')}${apparatusImage('lamp11', 'data-lit-lamp')}<span></span></div>`,
      resistor: '<div class="lab-resistor-housing"><span></span></div>',
      sample: rheostat
        ? `${apparatusImage('rheostat')}<span class="lab-rheostat-plate" data-lab-display="capacity"></span>${apparatusImage('slider', '', 'lab-handle-art')}<input aria-label="滑动变阻器滑片" data-param="position" type="range" min="0" max="100" step="0.1">`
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

  function mount(container, id, next, { standalone = false } = {}) {
    const state = stateSessions.get(id) ?? createState(id, read(id));
    stateSessions.set(id, state);
    const hasCompleted = () => standalone ? state.complete : [61, 62].every(lab => lab === id ? state.complete : done(lab));
    const challenge = id === 61
      ? '保持定值电阻不变，调节滑片，记录至少五组不同电压与电流。'
      : '更换定值电阻后先观察电压变化，再亲手调节滑片恢复目标电压。';
    const question = id === 61 ? '电压变为两倍，电流如何变化？用你自己的两组数据说明。' : '电阻从5 Ω换成10 Ω，滑片不动时电压如何变化？如何恢复？用数据说明。';
    let result, branch, wiringFrame, dragLead;
    container.innerHTML = `<section class="chapter16-lab" aria-labelledby="ch16-lab-title">
      <div class="lab-page-head">
        <div><p class="lab-path">${standalone ? '第17章 · 欧姆定律实验' : '第17章 · 先做实验'}</p><h1 id="ch16-lab-title">${id} 号 · ${names[id]}</h1><p>${challenge}</p></div>
        ${standalone ? '' : '<a class="button" href="#chapter-17">返回第17章</a>'}
      </div>
      <div class="lab-tabs" role="navigation" aria-label="课前实验">
        ${[61,62].map(lab => `<a href="#experiment-${lab}" ${lab === id ? 'aria-current="page"' : ''}>${lab} 号 · ${names[lab]} <span data-lab-done="${lab}"></span></a>`).join('')}
      </div>
      <div class="lab17-mode"><label>实验模式 <select data-mode><option value="guided">引导实验</option><option value="free">自由实验</option><option value="assessment">实验考核</option></select></label><p data-lab-display="hint"></p></div>
       <div class="lab-layout">
        <div class="lab-bench">
          <div class="lab-bench-heading"><strong>接线台</strong><span>拖器材本体可移动，点两端或拖接线柱可接线。</span>${btn('projection','投屏模式')}</div>
          <div class="lab-equipment" role="group" aria-label="添加器材">
            <strong>添加器材</strong>
            ${[...Object.keys(equipment), 'sample'].map(kind => `<button type="button" class="button" data-lab-action="add-device" data-kind="${kind}" aria-label="添加${kit(id, kind).name}">＋ ${kit(id, kind).name}</button>`).join('')}
          </div>
          <div class="lab-board"><canvas aria-hidden="true"></canvas>${state.devices.map(device => deviceMarkup(device, id)).join('')}</div>
          <p class="lab-circuit-status" role="status"></p>
          <div class="lab-tools">${btn('undo','撤销操作')}${btn('clear','拆掉全部导线')}${btn('empty','清空台面')}${btn('example','接线参考')}${btn('reset','重置实验台')}</div>
          <details class="lab-wire-list"><summary>查看或拆除单根导线</summary><div></div></details>
        </div>
        <aside class="lab-settings" aria-label="实验控制">
          <h2>调节条件</h2>
          <label class="lab-field"><span>电源电压</span><select data-param="supply" aria-label="电源电压">
            ${[1.5,2,3,4,4.5,6].map(v=>`<option value="${v}">${v} V</option>`).join('')}</select></label>
          <label class="lab-field"><span>电流表量程</span><select data-param="ampRange"><option value="0.6">0.6 A</option><option value="3">3 A</option></select></label>
           <label class="lab-field"><span>电压表量程</span><select data-param="voltRange"><option value="3">3 V</option><option value="15">15 V</option></select></label>
           <label class="lab-field"><span>定值电阻 R（断开开关后更换）</span><select data-param="fixed">${[5,10,15,20,25,40,50].map(v=>'<option value="'+v+'">'+v+' Ω</option>').join('')}</select></label>
           <label class="lab-field"><span>变阻器最大阻值</span><select data-param="capacity">${[10,20,50].map(v=>'<option value="'+v+'">'+v+' Ω</option>').join('')}</select></label>
           ${id===62?'<label class="lab-field"><span>目标电压</span><select data-param="target"><option value="1">1 V</option><option value="1.5">1.5 V</option><option value="2">2 V</option><option value="2.5">2.5 V</option><option value="3">3 V</option></select></label>':''}
          <dl class="lab-readings">
            <div><dt data-meter-name="ammeter">电流表示数</dt><dd data-lab-display="ammeter"></dd></div>
            <div><dt data-meter-name="voltmeter">电压表示数</dt><dd data-lab-display="voltmeter"></dd></div>
            <div><dt>模型计算</dt><dd data-lab-display="resistance"></dd></div>
          </dl>
          <p class="lab-model">低压理想化模型：电流表近似零电阻，电压表近似无限大电阻。电表以实际接线读数。</p>
          ${btn('record','记录当前实验','primary')}<p class="lab17-valid" data-lab-display="valid"></p>
        </aside>
      </div>
      <section class="lab-journal" aria-labelledby="lab-journal-title">
        <h2 id="lab-journal-title">实验记录</h2>
        <p class="lab-journal-note" role="status"></p>
        <div class="lab-table"><table><thead><tr><th>组次</th><th>定值 R / Ω</th><th>滑阻 / Ω</th><th>实际 U / V</th><th>I / A</th><th>${id===61?'U/I / Ω':'IR / V'}</th><th>目标 U / V</th><th>控制变量</th><th>我的观察</th><th>操作</th></tr></thead><tbody></tbody></table></div>
        <div class="lab-tools">${btn('export','导出数据 CSV')}${btn('clear-rows','清空本实验记录')}</div>
         <div class="lab17-charts"><div><h3>${id===61?'I-U 关系图':'I-R 关系图'}</h3><canvas class="lab17-chart" width="600" height="325" data-chart="main"></canvas></div>${id===62?'<div><h3>I-1/R 关系图</h3><canvas class="lab17-chart" width="600" height="325" data-chart="inverse"></canvas></div>':''}</div>
         <p class="lab-model">图像仅绘制满足控制变量要求的记录；未满足记录仍保留在表中。</p>
         <label class="lab-observation"><span>${question}</span><textarea rows="3" data-lab-note></textarea></label>
         <details><summary>写好结论后核对</summary><p>${id===61?'电阻一定时，电流与电压成正比；U/I 基本不变。':'电压一定时，电流与电阻成反比；IR 基本不变。更换较大电阻时先保持滑片观察电压，再增大变阻器阻值恢复目标电压。'}</p></details>
         <div class="lab17-assess" hidden><h3>实验考核</h3><label>保持什么量不变？ <select data-assess="control"><option value="">请选择</option><option value="R">电阻</option><option value="U">电压</option><option value="I">电流</option></select></label><label>电流与自变量的关系？ <select data-assess="relation"><option value="">请选择</option><option value="direct">正比例</option><option value="inverse">反比例</option></select></label> ${btn('grade','提交考核')}<p data-lab-display="score"></p></div>
      </section>
      <div class="lab-finish">
        <p role="status" data-lab-display="completion"></p>
        <div>${id === 61 ? '<a class="button" href="#experiment-62">去做 62 号实验</a>' : '<a class="button" href="#experiment-61">回到 61 号实验</a>'}
          ${btn('continue',standalone ? '查看本次实验记录' : '开始第17章刷题','primary')}</div>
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
    if(state.score!==null)panel.querySelector('[data-lab-display=score]').textContent=state.score+' / 100 分（上次考核）';
    for (const input of panel.querySelectorAll('[data-param]')) input.value = state[input.dataset.param];

    const display = (key, value) => {
      for (const output of panel.querySelectorAll(`[data-lab-display="${key}"]`)) output.textContent = value;
    };
    const saveCurrent = () => save(id, { rows: state.rows, observation: state.observation, complete: state.complete, score: state.score??null });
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
        const current=result?.status==='live'?result.wireCurrents?.[index]??0:0;
        if(Math.abs(current)>0.0001){
          const mx=(ax+bx)/2,my=(ay+by)/2+drop*.75,angle=Math.atan2(by-ay,bx-ax)+(current<0?Math.PI:0);
          draw.save();draw.translate(mx,my);draw.rotate(angle);draw.fillStyle='#fff7d6';draw.beginPath();draw.moveTo(8,0);draw.lineTo(-5,-5);draw.lineTo(-5,5);draw.closePath();draw.fill();draw.restore();
        }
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
      if (Math.abs(value ?? 0) > (current ? state.ampRange : state.voltRange)) return '超量程';
      return readout(value ?? 0, current ? 'A' : 'V', current ? 3 : 2, protectedCircuit);
    }

    function refreshMeasurements() {
      result = solve(state);
      branch = branchUse(state);
      const overRange = state.devices.some(device => ['ammeter','voltmeter'].includes(device.kind) && Math.abs(result.readings?.[device.id] ?? 0) > (device.kind === 'ammeter' ? state.ampRange : state.voltRange));
      if (!overRange && observe(state, result, branch)) {
        saveCurrent();
      }
      const protectedCircuit = result.status === 'short' || result.status === 'overload';
      const sample = blocks.get('sample');
      const resistance = id === 59 ? sample ? sampleOhms(state) : null : branch.resistance;
      display('resistance', !sample ? '—' : resistance === null ? branch.name
        : `${id !== 59 ? branch.name + ' · ' : ''}${resistance.toFixed(2)} Ω`);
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
          case 'resistor': output.textContent = (device.id==='resistor'?state.fixed:fixedOhms) + ' Ω'; break;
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
              current ? state.ampRange : state.voltRange, current ? 'A' : 'V');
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
        : overRange ? '电表超量程。请换合适的量程或减小电流、电压。' : descriptions[result.status] + (result.status==='live'?' · '+result.topology+((result.current??0)<0||(result.voltage??0)<0?' · 电表接反':''):'');
      status.classList.toggle('lab-warning', !state.pending && (protectedCircuit || overRange));
      panel.querySelector('[data-lab-action="record"]').disabled = protectedCircuit || result.status==='unpowered';
      const check=checked(state,result,branch);
      display('valid',check.valid?'当前有效：可以记录。':check.reasons.join('；'));
      display('hint',state.mode==='guided'?(result.status!=='live'?'先串联电源、开关、电流表、定值电阻和变阻器，电压表并联在定值电阻两端。':id===61?'保持定值电阻不变，滑动滑片获取不同 U、I。':'更换电阻后观察电压，再调节滑片让电压恢复目标值。'):'');
      panel.querySelector('[data-lab-action="example"]').hidden=state.mode!=='free';
      panel.querySelector('.lab17-assess').hidden=state.mode!=='assessment';
      panel.querySelector('.lab-journal details').hidden=state.mode==='assessment';
      panel.querySelector('[data-lab-action="example"]').disabled=state.mode!=='free';
      panel.querySelector('[data-param="fixed"]').disabled=state.closedSwitches.size>0;
      cancelAnimationFrame(wiringFrame);wiringFrame=requestAnimationFrame(showWireLines);
      panel.querySelector('[data-lab-action="continue"]').disabled = !hasCompleted();
      display('completion', hasCompleted() ? (standalone ? '本实验已完成，已记录至少 5 组不同的有效条件。' : '两个实验都已操作，可以开始刷题。')
        : state.complete ? '本实验已完成，可以继续另一个实验。'
        : '已记录 '+evidence(state)+' / 5 组不同的有效条件。请继续实验。');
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

    function chart(canvas, inverse=false){
      if(!canvas)return;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,margin={l:68,r:24,t:26,b:50};
      const points=state.rows.filter(r=>r.valid).map(r=>[id===61?Number(r.voltage):inverse?1/r.fixed:r.fixed,Number(r.current)]).filter(a=>a.every(Number.isFinite)).sort((a,b)=>a[0]-b[0]);
      const maxX=id===61?Math.max(3,...points.map(p=>p[0])):inverse?Math.max(.2,...points.map(p=>p[0])):Math.max(25,...points.map(p=>p[0]));
      const maxY=Math.max(.5,...points.map(p=>p[1]))*1.1;
      const x=v=>margin.l+v/maxX*(w-margin.l-margin.r),y=v=>h-margin.b-v/maxY*(h-margin.t-margin.b);
      ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.font='15px sans-serif';
      for(let i=0;i<=5;i++){const xx=x(maxX*i/5),yy=y(maxY*i/5);ctx.strokeStyle='#dce8ed';ctx.beginPath();ctx.moveTo(xx,margin.t);ctx.lineTo(xx,y(0));ctx.moveTo(x(0),yy);ctx.lineTo(x(maxX),yy);ctx.stroke();ctx.fillStyle='#345065';ctx.textAlign='center';ctx.fillText(Number((maxX*i/5).toFixed(3)),xx,h-margin.b+19);ctx.textAlign='right';ctx.fillText(Number((maxY*i/5).toFixed(2)),margin.l-8,yy+5);}
      ctx.strokeStyle='#23455d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x(0),margin.t);ctx.lineTo(x(0),y(0));ctx.lineTo(x(maxX),y(0));ctx.stroke();ctx.fillStyle='#23455d';ctx.textAlign='right';ctx.fillText(id===61?'U / V':inverse?'1/R / Ω⁻¹':'R / Ω',w-12,h-8);ctx.textAlign='left';ctx.fillText('I / A',8,19);
      if(points.length>1){ctx.strokeStyle='#1674a8';ctx.lineWidth=2;ctx.beginPath();points.forEach(([a,b],i)=>i?ctx.lineTo(x(a),y(b)):ctx.moveTo(x(a),y(b)));ctx.stroke();}
      for(const [a,b] of points){ctx.fillStyle='#146b9a';ctx.beginPath();ctx.arc(x(a),y(b),5,0,Math.PI*2);ctx.fill();}
      if(!points.length){ctx.fillStyle='#657f91';ctx.textAlign='center';ctx.fillText('等待有效实验记录',w/2,h/2);}
    }
    function renderRows() {
      rows.replaceChildren();
      if (!state.rows.length) {
        const cell = rows.insertRow().insertCell();cell.colSpan = 10;cell.textContent = '先完成接线与调节，再点击记录当前实验。';
      }
      state.rows.forEach((record,index)=>{
        const row=rows.insertRow();
        for(const value of [index+1,record.fixed,record.rheostat,record.voltage,record.current, record.derived,id===62?record.target:'—',record.valid?'有效':record.reasons.join('；')]){
          const td=row.insertCell();td.textContent=value??'—';
        }
        row.cells[7].className=record.valid?'lab17-ok':'lab17-bad';
        const observation=document.createElement('input');observation.value=record.note||'';observation.setAttribute('aria-label',`第 ${index+1} 组观察`);
        observation.addEventListener('input',()=>{record.note=observation.value;saveCurrent();});row.insertCell().append(observation);
        const remove=document.createElement('button');remove.type='button';remove.textContent='删除';remove.className='button';remove.addEventListener('click',()=>{state.rows.splice(index,1);renderRows();});row.insertCell().append(remove);
      });
      state.complete=evidence(state)>=5;
      saveCurrent();chart(panel.querySelector('[data-chart="main"]'));chart(panel.querySelector('[data-chart="inverse"]'),true);refreshMeasurements();
    }
    function record(){
      if(panel.querySelector('[data-lab-action="record"]').disabled)return;
      const test=checked(state,result,branch),i=result.current,u=result.voltage;
      const derived=id===61?(Number.isFinite(i)&&Math.abs(i)>epsilon?u/i:null):(Number.isFinite(i)?i*state.fixed:null);
      state.rows.push({mode:state.mode,fixed:state.fixed,rheostat:branch.resistance===null?'—':branch.resistance.toFixed(2),voltage:Number.isFinite(u)?u.toFixed(3):'—',current:Number.isFinite(i)?i.toFixed(4):'—',derived:Number.isFinite(derived)?derived.toFixed(2):'—',target:state.target,valid:test.valid,reasons:test.reasons,note:'',supply:state.supply,position:state.position,capacity:state.capacity,leads:structuredClone(state.leads),devices:structuredClone(state.devices),switches:[...state.closedSwitches],ampRange:state.ampRange,voltRange:state.voltRange});
      renderRows();journalNote.textContent='已记录第 '+state.rows.length+' 组（'+(test.valid?'有效':'未满足条件')+'）。';
    }

    const actions = {
      reset(){rememberBench();const fresh=createState(id,{rows:state.rows,observation:state.observation,complete:state.complete});for(const key of ['devices','layouts','leads','closedSwitches','supply','ampRange','voltRange','fixed','target','position','capacity'])state[key]=fresh[key];for(const input of panel.querySelectorAll('[data-param]'))input.value=state[input.dataset.param];syncEquipment();},
      'clear-rows'(){if(state.rows.length&&confirm('清空本实验所有记录？')){state.rows=[];renderRows();}},
      export(){const headers=['组次','R/Ω','滑阻/Ω','U/V','I/A','计算结果','目标电压/V','是否有效','说明','观察','接法'];const csv=[headers,...state.rows.map((r,i)=>[i+1,r.fixed,r.rheostat,r.voltage,r.current,r.derived,id===62?r.target:'',r.valid?'有效':'未满足',r.reasons.join('；'),r.note,JSON.stringify(r.leads)])].map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='实验'+id+'-记录.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},
      grade(){const c=panel.querySelector('[data-assess="control"]').value,r=panel.querySelector('[data-assess="relation"]').value;const score=12*evidence(state,true)+(c===(id===61?'R':'U')?20:0)+(r===(id===61?'direct':'inverse')?20:0);state.score=score;saveCurrent();display('score',score+' / 100 分（有效数据60分、控制变量20分、关系判断20分）');},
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
        const unit = current ? 'A' : 'V', full = current ? state.ampRange : state.voltRange;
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
      if(key==='fixed'&&state.closedSwitches.size){input.value=state.fixed;return;}
      state[key] = key === 'material' ? input.value : Number(input.value);
      refreshMeasurements();
    }
    panel.addEventListener('input', changeParameter);
    panel.addEventListener('change', changeParameter);
    const modeSelect=panel.querySelector('[data-mode]');modeSelect.value=state.mode;modeSelect.addEventListener('change',()=>{state.mode=modeSelect.value;refreshMeasurements();});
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

  return { mount, complete, done, createState, demonstration, solve, branchUse, checked, evidence };
})();

