'use strict';
const Ink = (() => {
  const prefix = 'hongren.english.vocabulary.1.';
  const safe = (v) =>
    String(v ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const key = (t) => t.toLowerCase().replace(/[’‘]/g, "'");
  const bank = new Map();
  let data = { glosses: {}, texts: {}, spots: {} },
    last = null,
    liveSection = '',
    vocabFilter = 'learning',
    hiddenGloss = false;
  const split = /[A-Za-z]+(?:['’\-][A-Za-z]+)*/g;
  function sync() {
    try {
      const fresh = new Map();
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k?.startsWith(prefix)) continue;
        const item = JSON.parse(localStorage.getItem(k));
        if (item?.word && Array.isArray(item.sources)) fresh.set(key(item.word), item);
      }
      bank.clear();
      for (const [k, v] of fresh) bank.set(k, v);
    } catch {}
  }
  function save(r) {
    const k = key(r.word);
    bank.set(k, r);
    try {
      localStorage.setItem(prefix + k, JSON.stringify(r));
      return true;
    } catch {
      return false;
    }
  }
  function read(k) {
    try {
      const v = JSON.parse(localStorage.getItem(prefix + k));
      if (v?.word && Array.isArray(v.sources)) {
        bank.set(k, v);
        return v;
      }
    } catch {}
    return bank.get(k);
  }
  const learned = (k) => bank.get(k)?.state === 'learning';
  const count = () => [...bank.values()].filter((w) => w.state === 'learning').length;
  async function init() {
    const res = await fetch('word-lookup.json');
    if (!res.ok) throw Error('word-lookup');
    data = await res.json();
    sync();
  }
  function gloss(w, ctx) {
    const k = key(w),
      l = ctx.toLowerCase();
    if (k === 'light')
      return /bulb/.test(l)
        ? '电灯的；light bulb 指电灯泡'
        : /father/.test(l)
          ? '光明（Father of the Light 指“光明之父”）'
          : data.glosses[k];
    if (k === 'point')
      return /good point/.test(l)
        ? '观点；道理（That’s a good point. 意为“说得有道理。”）'
        : /lever|tiny/.test(l)
          ? '支点；杠杆支撑、转动的位置'
          : data.glosses[k];
    if (k === 'like')
      return /like (small|ramps?|birds)|work like|they.re like/.test(l) ? '像；例如' : data.glosses[k];
    if (k === 'lives') return '生活（life 的复数）';
    if (k === 'life') return '生活';
    if (k === 'fair') return '展览会（Science Fair 指科技展）';
    if (k === 'building') return /when building/.test(l) ? '建造；修建' : '建筑物；大楼';
    if (k === 'energy') return /time and energy/.test(l) ? '精力；力气' : '能源';
    if (k === 'bow') return '弓；蝴蝶结；也可指鞠躬，读音随词义而变。';
    if (k === 'saw') return '锯子（文中指鲁班发明的工具）';
    if (k === 'wheels' && /water wheels/.test(l)) return '轮子（water wheels 指水车）';
    if (k === 'lift') return '抬起；提起';
    if (k === 'cool') return '很酷；令人兴奋的';
    if (k === 'time' && /tell|know the time/.test(l)) return '时间；钟点';
    if (k === 'free' && /work free/.test(l)) return '自由的；不受限制的';
    if (k === 'used' && /used for/.test(l)) return '被用来（be used for 指用于……）';
    if (k === 'make' || k === 'made' || k === 'makes')
      return /easier|easy|better|harder|relaxed/.test(l) ? '使；让' : data.glosses[k];
    return data.glosses[k];
  }
  function words(line) {
    let before = 0,
      markup = '';
    for (const m of line.matchAll(split)) {
      const term = m[0],
        k = key(term);
      markup += safe(line.slice(before, m.index));
      before = m.index + term.length;
      if (!data.glosses[k] || (/^[A-E]$/.test(term) && line[before] === '.') || line[before] === '_')
        markup += safe(term);
      else
        markup +=
          '<button type="button" class="ink-word' +
          (learned(k) ? ' marked' : '') +
          '" data-word="' +
          safe(k) +
          '">' +
          safe(term) +
          '</button>';
    }
    return markup + safe(line.slice(before));
  }
  function text(line) {
    return '<span data-sentence="' + safe(line) + '">' + words(line) + '</span>';
  }
  function setSection(id) {
    liveSection = id;
  }
  function rectangles(sec, clipIdx, rect) {
    const [, x0, y0, r, b] = rect,
      w = r - x0,
      h = b - y0;
    return (data.spots[sec] || [])
      .filter((a) => a[0] === clipIdx)
      .map(
        ([, x, y, ww, hh, k, line]) =>
          '<button tabindex="-1" type="button" class="word-hit' +
          (learned(k) ? ' marked' : '') +
          '" aria-label="查词 ' +
          safe(k) +
          '" data-word="' +
          safe(k) +
          '" data-line="' +
          line +
          '" style="left:' +
          (((x - x0) / w) * 100).toFixed(2) +
          '%;top:' +
          (((y - y0) / h) * 100).toFixed(2) +
          '%;width:' +
          ((ww / w) * 100).toFixed(2) +
          '%;height:' +
          ((hh / h) * 100).toFixed(2) +
          '%"></button>',
      )
      .join('');
  }
  function reading(sec) {
    const lines = data.texts[sec] || [];
    return lines.length
      ? '<div class="point-reading">' +
          lines.map((l) => '<p lang="en">' + text(l) + '</p>').join('') +
          '</div>'
      : '';
  }
  const hasText = (sec) => (data.texts[sec] || []).length > 0;
  function highlight(k, on) {
    for (const b of document.querySelectorAll('[data-word]'))
      if (b.dataset.word === k) b.classList.toggle('marked', on);
  }
  function oneSentence(line, k) {
    const parts = line
      .match(/[^.!?！？]+[.!?！？]?/g)
      ?.map((p) => p.trim())
      .filter(Boolean) || [line];
    return (
      parts.find((s) => s.length > 7 && [...s.matchAll(split)].some((m) => key(m[0]) === k)) || line
    );
  }
  function close() {
    const pop = document.getElementById('word-peek');
    if (pop) {
      pop.hidden = true;
      if (pop.parentElement !== document.body) document.body.appendChild(pop);
    }
  }
  function tapped(b, sec) {
    const k = b.dataset.word;
    const l = b.hasAttribute('data-line')
      ? (data.texts[sec] || [])[Number(b.dataset.line)] || ''
      : b.closest('[data-sentence]')?.dataset.sentence || b.textContent;
    const sentence = oneSentence(l, k),
      zh = gloss(k, sentence);
    if (!zh) return;
    const actual = [...sentence.matchAll(split)].find((m) => key(m[0]) === k)?.[0] || k;
    const r = read(k) || { word: actual, sources: [], created: Date.now() };
    const source = { sec, context: sentence, zh };
    if (!r.sources.some((s) => s.sec === sec && s.context === sentence && s.zh === zh))
      r.sources.push(source);
    r.meaning = zh;
    r.state = 'learning';
    r.updated = Date.now();
    const ok = save(r);
    highlight(k, true);
    last = b;
    const pop = document.getElementById('word-peek'),
      host = b.closest('dialog[open]') || document.body;
    if (pop.parentNode !== host) host.appendChild(pop);
    document.getElementById('peek-term').textContent = actual;
    document.getElementById('peek-zh').textContent = zh;
    document.getElementById('peek-state').textContent = ok
      ? '已标黄，已收进生词本'
      : '已标黄，本次会话已收录';
    pop.hidden = false;
    const box = b.getBoundingClientRect(),
      ph = pop.offsetHeight,
      pw = pop.offsetWidth;
    pop.style.left = Math.max(6, Math.min(window.innerWidth - pw - 7, box.left)) + 'px';
    pop.style.top =
      (box.bottom + ph + 8 < window.innerHeight ? box.bottom + 4 : Math.max(7, box.top - ph - 5)) + 'px';
  }
  function rememberGame(w, unit) {
    const k = key(w.en),
      r = read(k) || { word: w.en, sources: [], created: Date.now() };
    const context = w.context.replace(/\[([^\]]+)\]/, '$1'),
      sec = 'U' + unit,
      zh = w.zh;
    if (!r.sources.some((s) => s.sec === sec && s.context === context))
      r.sources.push({ sec, context, zh });
    r.state = 'learning';
    r.meaning = zh;
    r.updated = Date.now();
    save(r);
    return r;
  }
  function sourceName(sec) {
    if(sec==='G5')return 'Unit 5 考前语法复习';
    if (/^U[1-6]$/.test(sec)) return '课本 Unit ' + sec.slice(1);
    const roman = [
      '一',
      '二',
      '三',
      '四',
      '五',
      '六',
      '七',
      '八',
      '九',
      '十',
      '十一',
      '十二',
      '十三',
      '十四',
    ];
    return sec[0] + ' 卷 · 第' + (roman[Number(sec.slice(1)) - 1] || sec.slice(1)) + '大题';
  }
  const href = (s) =>
    s === "G5" ? "?view=grammar" : /^U[1-6]$/.test(s)
      ? '../word-post/?unit=' + s.slice(1) + '&mode=list'
      : '?paper=' + s[0] + '&section=' + Number(s.slice(1));
  function notebook() {
    const entries = [...bank.entries()]
      .filter(([, r]) => r.state === vocabFilter)
      .sort((a, b) => b[1].updated - a[1].updated);
    return (
      '<section class="error-card"><div class="error-title"><div><p class="kicker">ENGLISH WORDS</p><h2>我的生词本</h2><span class="status-text">点词时一起收下的中文意思和原句，都在这里。</span></div>' +
      '<button data-v-hide>' +
      (hiddenGloss ? '显示中文意思' : '遮住中文自测') +
      '</button><button class="primary" data-repair>练我收藏的词</button></div><div class="error-tabs">' +
      ['learning', 'known']
        .map(
          (k) =>
            '<button data-v-filter="' +
            k +
            '" aria-pressed="' +
            (vocabFilter === k) +
            '">' +
            (k === 'learning' ? '在学' : '已掌握') +
            ' ' +
            [...bank.values()].filter((r) => r.state === k).length +
            '</button>',
        )
        .join('') +
      '</div><div class="v-grid">' +
      entries
        .map(([k, r]) => {
          const sources = r.sources;
          return (
            '<article class="v-card"><h3 lang="en">' +
            safe(r.word) +
            '</h3>' +
            (hiddenGloss
              ? '<details class="meaning"><summary>看词义</summary><p>' +
                safe(r.meaning) +
                '</p></details>'
              : '<p class="meaning">' + safe(r.meaning) + '</p>') +
            '<details><summary>回看原句 · ' +
            sources.length +
            ' 处</summary>' +
            sources
              .map(
                (s) =>
                  '<div class="v-source"><a href="' +
                  safe(href(s.sec)) +
                  '">' +
                  safe(sourceName(s.sec)) +
                  ' ↗</a><p lang="en">' +
                  safe(s.context) +
                  '</p>' +
                  (!hiddenGloss ? '<small>' + safe(s.zh) + '</small>' : '') +
                  '</div>',
              )
              .join('') +
            '</details>' +
            '<button class="minor" data-v-state="' +
            safe(k) +
            '">' +
            (vocabFilter === 'learning' ? '我记住了 ✓' : '放回在学') +
            '</button></article>'
          );
        })
        .join('') +
      (!entries.length
        ? ' <p>' +
          (vocabFilter === 'learning'
            ? '做题时点一下英语词，词义和原句就会出现在这里。'
            : '在学词条点「我记住了」后，会移到这里。') +
          '</p>'
        : '') +
      '</div></section>'
    );
  }
  function controls(b) {
    const d = b.dataset;
    if ('vHide' in d) {
      hiddenGloss = !hiddenGloss;
      return true;
    }
    if ('vFilter' in d) {
      vocabFilter = d.vFilter;
      return true;
    }
    if ('vState' in d) {
      const r = read(d.vState);
      if (r) {
        r.state = r.state === 'learning' ? 'known' : 'learning';
        r.updated = Date.now();
        save(r);
        highlight(d.vState, r.state === 'learning');
      }
      return true;
    }
    return false;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.hasAttribute('data-word')) {
      tapped(b, liveSection);
      document.dispatchEvent(new Event('ink-count'));
      return;
    }
    if (b?.id === 'peek-close') {
      close();
      last?.focus({ preventScroll: true });
      return;
    }
    if (!e.target.closest('#word-peek')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
  document.addEventListener('scroll', () => close(), { capture: true, passive: true });
  return {
    init,
    setSection,
    text,
    reading,
    hasText,
    rectangles,
    notebook,
    count,
    controls,
    sync,
    close,
    rememberGame,
    studyWords: () => [...bank.values()].filter((r) => r.state === 'learning'),
    sourceHref: href,
    learned,
  };
})();
