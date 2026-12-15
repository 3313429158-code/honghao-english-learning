'use strict';

/* The scratch sheet has fixed logical coordinates, so drawings stay intact when resized. */
const physicsScratchpad = (() => {
  const W = 1000, H = 1300, PIXEL_W = 1600, PIXEL_H = 2080;
  const PREFIX = 'sz-physics-scratch-v1-';
  const COLORS = ['#172d46', '#126dab', '#bf3b36'];
  const WIDTHS = [3, 5, 9];
  const cache = new Map();
  const prefs = { tool: 'pen', color: COLORS[0], width: WIDTHS[1], grid: true };
  let active = null;

  function stateFor(id) {
    if (cache.has(id)) return cache.get(id);
    let strokes = [], saved = true;
    try {
      const data = JSON.parse(localStorage.getItem(PREFIX + id) || '[]');
      if (Array.isArray(data)) strokes = data.filter(s =>
        ['pen', 'line', 'eraser'].includes(s?.tool) &&
        COLORS.includes(s.color) && Number.isFinite(s.width) && s.width > 0 &&
        Array.isArray(s.points) && s.points.length && s.points.every(p =>
          Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)));
    } catch { saved = false; }
    const state = { strokes, past: strokes.map(stroke => ({type: 'add', stroke})), future: [], saved };
    cache.set(id, state);
    return state;
  }

  function save(id, state) {
    try {
      if (state.strokes.length) localStorage.setItem(PREFIX + id, JSON.stringify(state.strokes));
      else localStorage.removeItem(PREFIX + id);
      state.saved = true;
    } catch { state.saved = false; }
  }

  function history(state, action) {
    state.past.push(action);
    state.future.length = 0;
  }

  function undo(state) {
    const action = state.past.pop();
    if (!action) return false;
    if (action.type === 'clear') state.strokes = action.previous.slice();
    else state.strokes.pop();
    state.future.push(action);
    return true;
  }

  function redo(state) {
    const action = state.future.pop();
    if (!action) return false;
    if (action.type === 'clear') state.strokes = [];
    else state.strokes.push(action.stroke);
    state.past.push(action);
    return true;
  }

  function brush(ctx, stroke) {
    const points = stroke.points;
    if (!points.length) return;
    ctx.save();
    ctx.setTransform(PIXEL_W / W, 0, 0, PIXEL_H / H, 0, 0);
    ctx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.lineWidth = stroke.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = ctx.fillStyle = stroke.color;
    if (points.length === 1 || points.every(p => p[0] === points[0][0] && p[1] === points[0][1])) {
      ctx.beginPath();
      ctx.arc(points[0][0], points[0][1], stroke.width / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.stroke();
    }
    ctx.restore();
  }

  function mount(root, questionId, jump) {
    unmount();
    if (!root) return;
    const id = String(questionId);
    const state = stateFor(id);
    root.innerHTML = `
      <div class="scratchpad-top">
        <div class="scratchpad-title"><div><h2>手写草稿板</h2><p>列公式、计算、画电路图</p></div><button type="button" class="scratch-btn scratch-expand" data-pad="expand" aria-expanded="false">⛶ 全屏</button></div>
        <div class="scratch-toolbar" role="group" aria-label="草稿板绘图工具">
          <div class="scratch-tool-group"><button type="button" class="scratch-btn" data-pad="pen" aria-pressed="true">✎ 画笔</button><button type="button" class="scratch-btn" data-pad="line" aria-pressed="false">╱ 直线</button><button type="button" class="scratch-btn" data-pad="eraser" aria-pressed="false">擦除</button></div>
          <div class="scratch-tool-group scratch-colors" aria-label="画笔颜色">
            ${COLORS.map((color, i) => `<button type="button" class="scratch-swatch" style="--swatch:${color}" data-color="${color}" aria-label="${['深色','蓝色','红色'][i]}画笔" aria-pressed="false"></button>`).join('')}
          </div>
          <label class="scratch-width">粗细 <select aria-label="画笔粗细" data-pad-width><option value="3">细</option><option value="5">中</option><option value="9">粗</option></select></label>
          <div class="scratch-tool-group"><button type="button" class="scratch-btn" data-pad="undo" title="撤销上一笔（Ctrl+Z）">↶ 撤销</button><button type="button" class="scratch-btn" data-pad="redo" title="恢复（Ctrl+Shift+Z）">↷ 恢复</button><button type="button" class="scratch-btn" data-pad="grid" aria-pressed="true">网格</button><button type="button" class="scratch-btn scratch-clear" data-pad="clear">清空</button></div>
        </div>
      </div>
      <div class="scratch-paper" data-grid="true">
        <canvas width="${PIXEL_W}" height="${PIXEL_H}" tabindex="0" aria-label="手写草稿画板，使用鼠标、手写笔或触屏绘图"></canvas>
      </div>
      <div class="scratchpad-foot"><span>本题独立草稿 · 支持手写笔、手指及鼠标</span><span data-pad-status role="status"></span></div>`;

    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) { root.innerHTML = '<p>此浏览器暂不支持手写画板。</p>'; return; }
    const base = document.createElement('canvas');
    base.width = PIXEL_W;
    base.height = PIXEL_H;
    const baseCtx = base.getContext('2d');
    if (!baseCtx) return;
    const paper = root.querySelector('.scratch-paper');
    const status = root.querySelector('[data-pad-status]');
    const expandButton = root.querySelector('[data-pad="expand"]');
    const widthSelect = root.querySelector('[data-pad-width]');
    const listeners = new AbortController();
    const signal = listeners.signal;
    let stroke = null, pointerId = null, frame = 0, expanded = false, returnFocus = null;

    const controls = name => root.querySelector('[data-pad="' + name + '"]');

    function updateControls() {
      for (const name of ['pen', 'line', 'eraser']) controls(name).setAttribute('aria-pressed', String(prefs.tool === name));
      root.querySelectorAll('[data-color]').forEach(button => button.setAttribute('aria-pressed', String(prefs.color === button.dataset.color)));
      controls('undo').disabled = !state.past.length;
      controls('redo').disabled = !state.future.length;
      controls('clear').disabled = !state.strokes.length;
      controls('grid').setAttribute('aria-pressed', String(prefs.grid));
      paper.dataset.grid = String(prefs.grid);
      canvas.dataset.tool = prefs.tool;
      widthSelect.value = String(prefs.width);
      status.textContent = state.saved ? (state.strokes.length ? '本题草稿已保存' : '尚无草稿') : '仅本次打开期间保留（存储受限）';
    }

    function present() {
      frame = 0;
      ctx.clearRect(0, 0, PIXEL_W, PIXEL_H);
      ctx.drawImage(base, 0, 0);
      if (stroke) brush(ctx, stroke);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(present);
    }

    function rebuild() {
      baseCtx.clearRect(0, 0, PIXEL_W, PIXEL_H);
      state.strokes.forEach(s => brush(baseCtx, s));
      present();
    }

    function point(event) {
      const rect = canvas.getBoundingClientRect();
      return [
        Math.round(Math.max(0, Math.min(W, (event.clientX - rect.left) * W / rect.width))),
        Math.round(Math.max(0, Math.min(H, (event.clientY - rect.top) * H / rect.height)))
      ];
    }

    function append(event) {
      const p = point(event);
      if (stroke.tool === 'line') {
        const start = stroke.points[0];
        // Snap lines close to horizontal/vertical, useful for tidy circuit diagrams.
        const dx = p[0] - start[0], dy = p[1] - start[1];
        if (Math.abs(dx) > 5 && Math.abs(dy) < Math.abs(dx) * .14) p[1] = start[1];
        else if (Math.abs(dy) > 5 && Math.abs(dx) < Math.abs(dy) * .14) p[0] = start[0];
        stroke.points[1] = p;
      } else {
        const last = stroke.points.at(-1);
        if (last[0] !== p[0] || last[1] !== p[1]) stroke.points.push(p);
      }
    }

    function finish(event) {
      if (!stroke || (event && event.pointerId !== pointerId)) return;
      if (event?.type === 'pointerup') append(event);
      const finished = stroke;
      stroke = null;
      const released = pointerId;
      pointerId = null;
      if (canvas.hasPointerCapture?.(released)) canvas.releasePointerCapture(released);
      state.strokes.push(finished);
      history(state, {type: 'add', stroke: finished});
      brush(baseCtx, finished);
      if (frame) cancelAnimationFrame(frame);
      present();
      save(id, state);
      updateControls();
    }

    function setExpanded(on, focusFrom) {
      if (expanded === on) return;
      expanded = on;
      if (on) {
        returnFocus = focusFrom || document.activeElement;
        root.classList.add('scratchpad-expanded');
        document.body.classList.add('scratchpad-open');
        expandButton.textContent = '收起全屏';
        expandButton.setAttribute('aria-expanded', 'true');
        root.scrollTop = 0;
        expandButton.focus({preventScroll: true});
      } else {
        root.classList.remove('scratchpad-expanded');
        document.body.classList.remove('scratchpad-open');
        expandButton.textContent = '⛶ 全屏';
        expandButton.setAttribute('aria-expanded', 'false');
        if (returnFocus?.isConnected) returnFocus.focus({preventScroll: true});
        returnFocus = null;
      }
    }

    function changeHistory(action) {
      finish();
      if (action === 'undo' ? undo(state) : redo(state)) {
        save(id, state);
        rebuild();
        updateControls();
      }
    }

    canvas.addEventListener('pointerdown', event => {
      if (pointerId !== null || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault();
      pointerId = event.pointerId;
      stroke = {tool: prefs.tool, color: prefs.color, width: prefs.tool === 'eraser' ? 30 : prefs.width, points: [point(event)]};
      canvas.focus({preventScroll: true});
      canvas.setPointerCapture(event.pointerId);
      schedule();
    }, {signal});
    canvas.addEventListener('pointermove', event => {
      if (!stroke || event.pointerId !== pointerId) return;
      event.preventDefault();
      const events = event.getCoalescedEvents?.() || [];
      (events.length ? events : [event]).forEach(append);
      schedule();
    }, {signal});
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, finish, {signal});
    canvas.addEventListener('contextmenu', event => event.preventDefault(), {signal});
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || button.disabled) return;
      if (button.dataset.color) {
        prefs.color = button.dataset.color;
        if (prefs.tool === 'eraser') prefs.tool = 'pen';
      } else {
        const action = button.dataset.pad;
        if (['pen', 'line', 'eraser'].includes(action)) prefs.tool = action;
        if (action === 'grid') prefs.grid = !prefs.grid;
        if (action === 'expand') setExpanded(!expanded, button);
        if (action === 'undo' || action === 'redo') return changeHistory(action);
        if (action === 'clear' && state.strokes.length) {
          finish();
          history(state, {type: 'clear', previous: state.strokes.slice()});
          state.strokes = [];
          save(id, state);
          rebuild();
        }
      }
      updateControls();
    }, {signal});
    widthSelect.addEventListener('change', () => {
      const value = Number(widthSelect.value);
      if (WIDTHS.includes(value)) prefs.width = value;
    }, {signal});
    jump?.addEventListener('click', () => setExpanded(true, jump), {signal});
    root.addEventListener('keydown', event => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === 'z' || key === 'y') {
        event.preventDefault();
        event.stopPropagation();
        changeHistory(key === 'y' || event.shiftKey ? 'redo' : 'undo');
      }
    }, {signal});
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && expanded) {
        event.preventDefault();
        setExpanded(false);
      }
    }, {signal});
    active = {destroy() {
      finish();
      if (frame) cancelAnimationFrame(frame);
      listeners.abort();
      root.classList.remove('scratchpad-expanded');
      document.body.classList.remove('scratchpad-open');
    }};
    rebuild();
    updateControls();
  }

  function unmount() { active?.destroy(); active = null; }
  return {mount, unmount};
})();
