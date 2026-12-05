'use strict';

const WordRepair = (() => {
  const key = 'hongren.word-repair.v1';
  const cap = 8;
  const examples = {
    wheel: 'One [wheel] on my toy car is broken.',
    wheels: 'My desk chair has five [wheels], so I can move it easily.',
    ramp: 'We pushed the heavy box up a [ramp] into the truck.',
    lever: 'We used a long bar as a [lever] to lift the stone.',
    lift: 'The box is too heavy for me to [lift] by myself.',
    inventor: 'The young [inventor] built a machine to water his plants.',
    invention: 'This new [invention] helps blind people read.',
    invent: 'I want to [invent] a machine that can fold my clothes.',
    useful: 'An umbrella is [useful] when it starts to rain.',
    machine: 'Put the dirty clothes into the washing [machine].',
    pulley: 'We can lift a bucket with a rope running over a [pulley].',
    screw: 'One [screw] fell out of the chair, so Dad put it back with a screwdriver.',
    wedge: 'Dad put a [wedge] under the door to keep it open.',
    carry: 'Can you help me [carry] these books to the classroom?',
    heavy: 'The suitcase is too [heavy] for me to pick up.',
    easier: 'Moving the table is [easier] when two people help.',
    tool: 'This [tool] helps me cut paper into circles.',
    energy: 'The lights get [energy] from the sun.',
    electricity: 'When the storm cut off the [electricity], all the lights went out.',
    save: 'I turn off the lights before I leave to [save] energy.',
    'be used for': 'A bowl can [be used for] mixing flour and water.'
  };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const norm = (value) => String(value).normalize('NFKC').toLowerCase().trim()
    .replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  const mixed = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const index = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[index]] = [copy[index], copy[i]];
    }
    return copy;
  };
  function read() {
    try {
      return JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
    } catch {
      return {};
    }
  }
  let round;
  let status = '';

  function fromSource(word, source) {
    const pattern = norm(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/'/g, "['’‘]").replace(/ /g, '\\s+');
    const match = new RegExp('(?<![A-Za-z])' + pattern + '(?![A-Za-z])', 'i').exec(source.context || '');
    if (!match || /_{2,}/.test(source.context) || source.context.trim().length <= match[0].length) return null;
    return {
      before: source.context.slice(0, match.index),
      after: source.context.slice(match.index + match[0].length),
      answer: match[0],
      meaning: source.zh,
      source
    };
  }
  function prompts(entry) {
    const { word, sources, meaning } = entry;
    const original = sources.map((source) => fromSource(word, source)).filter(Boolean);
    const first = original[0] ?? { answer: word, meaning, source: sources[0] };
    const example = Object.hasOwn(examples, norm(word)) && examples[norm(word)].match(/^(.*?)\[([^\]]+)\](.*)$/);
    const next = (example && {
      before: example[1], after: example[3], answer: example[2], meaning: first.meaning ?? meaning
    }) || original.find((item) => item.before !== first.before || item.after !== first.after);
    return (next ? [first, next] : [first]).map((prompt) => ({ ...prompt, word, meaning: prompt.meaning || meaning || '' }));
  }
  function start() {
    Ink.sync();
    const stats = read();
    const words = Ink.studyWords().filter((entry) => entry.meaning || entry.sources.length)
      .sort((a, b) =>
        Number(!!stats[b.word]?.needsPractice) - Number(!!stats[a.word]?.needsPractice)
        || (stats[a.word]?.at ?? 0) - (stats[b.word]?.at ?? 0)
        || (b.updated ?? 0) - (a.updated ?? 0))
      .slice(0, cap);
    if (!words.length) return;
    const cards = words.map(prompts);
    round = {
      index: 0, hints: 0, result: '', response: '', independent: new Set(), missed: new Set(),
      passed: new Set(), recovery: new Set(), size: words.length,
      queue: [...mixed(cards.map(([first]) => first)), ...mixed(cards.flatMap(([, second]) => second ? [second] : []))]
    };
    status = '';
  }
  function finish() {
    const stats = read();
    for (const word of new Set([...round.passed, ...round.missed])) {
      stats[word] = { at: Date.now(), needsPractice: round.missed.has(word) };
    }
    try {
      localStorage.setItem(key, JSON.stringify(stats));
    } catch {
      status = '浏览器存储不可用，本轮记录只能在此页查看。';
      return;
    }
    if (round.passed.size) {
      status = '已完成一轮，可以去灵兽园查看今日打卡。';
      window.HongrenRewards.markTask('words').catch(() => {
        status = '本轮已练完，打卡记录暂时没有保存。';
        const message = document.querySelector('[data-repair-status]');
        if (message) message.textContent = status;
      });
    }
  }
  const current = () => round.queue[round.index];
  function answer(value, reveal = false) {
    if (round.result || (!value.trim() && !reveal)) return;
    const card = current();
    const correct = !reveal && norm(value) === norm(card.answer);
    round.result = correct ? 'correct' : reveal ? 'shown' : 'wrong';
    round.response = value.trim();
    if (correct) round.passed.add(card.word);
    if (correct && !round.hints && !card.retry) round.independent.add(card.word);
    else if (!correct || round.hints) {
      round.missed.add(card.word);
      if (!card.retry && !round.recovery.has(card.word)) {
        round.recovery.add(card.word);
        round.queue.splice(Math.min(round.index + 3, round.queue.length), 0, { ...card, retry: true });
      }
    }
  }
  function markup() {
    const width = '<a class="repair-link" href="../spirit-garden/">去灵兽园 ↗</a>';
    const startButton = '<button class="primary" data-repair-start>' + (round ? '再练一轮' : '开始练习') + '</button>';
    const top = '<div class="error-title"><div><h2>喵桑的句子修理铺</h2><span class="status-text">'
      + '把收藏的词放回句子，答错或看过提示的词会再来一次。' + '</span></div>' + width + '</div>';
    if (!round) {
      const count = Ink.count();
      return '<section class="error-card repair">' + top + '<p>' + (count
        ? '生词本有 ' + count + ' 个在学词，每轮练最多 ' + cap + ' 个。'
        : '生词本还没有在学词。做试卷时点一下英文单词，就可以把它收进来。')
        + '</p>' + (count ? startButton : '<button data-vocab>回到生词本</button>') + '</section>';
    }
    const card = current();
    if (!card) return '<section class="error-card repair">' + top + '<h3 tabindex="-1" data-repair-focus>这一轮修好了</h3><p>练了 '
      + round.size + ' 个词，其中 ' + round.independent.size + ' 个曾独立答对。</p>'
      + '<p>下次优先复习：' + (round.missed.size ? [...round.missed].map(esc).join('、') : '本轮没有待复习词') + '</p>'
      + '<p class="status-text" role="status" data-repair-status>' + esc(status) + '</p>' + startButton + '</section>';
    const isContext = card.before !== undefined;
    const line = isContext
      ? '<p class="repair-prompt" lang="en">' + esc(card.before) + '<b>'
        + (round.result ? esc(card.answer) : '____') + '</b>' + esc(card.after) + '</p>'
      : '<p class="repair-prompt">写出意思是「' + esc(card.meaning) + '」的英文。</p>';
    const hint = round.hints ? '<p class="repair-hint">首字母 ' + esc(card.answer[0])
      + (round.hints > 1 ? ' · ' + esc(card.meaning) : '') + '</p>' : '';
    const note = card.source ? '<a class="repair-link" href="' + esc(Ink.sourceHref(card.source.sec)) + '">回看来源 ↗</a>' : '';
    const result = '<div role="status" class="repair-result ' + round.result + '"><p>'
      + (round.result === 'correct' ? '修好啦！' : round.result === 'shown' ? '完整写法是 ' + esc(card.answer) + '。'
        : '你写的是 ' + esc(round.response) + '，这里应写 ' + esc(card.answer) + '。')
      + ' ' + esc(card.meaning) + '</p>' + note + '</div>'
      + '<button class="primary" data-repair-next data-repair-focus>'
      + (round.index + 1 === round.queue.length ? '查看本轮结果' : '下一张修理单 →') + '</button>';
    return '<section class="error-card repair">' + top + '<p class="repair-count">第 ' + (round.index + 1) + ' / ' + round.queue.length
      + ' 题' + (card.retry ? ' · 回练' : '') + '</p>' + line + (round.result ? result : hint
      + '<form id="repair-answer"><label for="repair-entry">写出英文</label><div class="repair-submit">'
      + '<input id="repair-entry" required autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="100" data-repair-focus>'
      + '<button class="primary" type="submit">提交</button></div></form><div class="repair-tools">'
      + (round.hints < 2 && (isContext || round.hints === 0) ? '<button type="button" data-repair-hint>'
      + (round.hints ? '看中文提示' : '提示首字母') + '</button>' : '')
      + '<button type="button" data-repair-reveal>查看答案</button></div>') + '</section>';
  }
  function controls(button) {
    const data = button.dataset;
    if ('repairStart' in data) start();
    else if ('repairHint' in data) round.hints++;
    else if ('repairReveal' in data) answer('', true);
    else if ('repairNext' in data) {
      round.index++;
      round.result = '';
      round.hints = 0;
      if (!current()) finish();
    } else return false;
    return true;
  }
  return { markup, controls, answer };
})();
