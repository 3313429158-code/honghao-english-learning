/* Each group's 32 word pairs are played in boards of four. */
let matchProgress = {};
let matchBoard = null;
const pairsPerBoard = 4;

// Distinguish close meanings when both words appear on the same board.
const matchMeanings = {
  birth:'出生；诞生（名词）', born:'出生的（与 be 连用）',
  slim:'苗条的；纤细的', thin:'薄的；瘦的',
  door:'房间或建筑物的门', gate:'院门；校门',
  madam:'女士（当面礼貌称呼）', Miss:'小姐（常放在姓氏前）',
  Mrs:'夫人；太太（称谓）', Ms:'女士（不区分婚姻状况）',
  harm:'危害；害处', hurt:'使受伤；感到疼痛',
  glad:'很高兴的（如听到好消息时）', happy:'快乐的；幸福的',
  lot:'大量（用于 a ___ of）', many:'许多（修饰可数名词复数）',
  fine:'晴朗的；罚款', quite:'相当；完全', rather:'宁可；宁愿',
  her:'她（宾格）；她的（后接名词）', hers:'她的（可单独使用）',
  my:'我的（后接名词）', mine:'我的（可单独使用）；矿井',
  their:'他们的（后接名词）', theirs:'他们的（可单独使用）',
  your:'你的；你们的（后接名词）', yours:'你的；你们的（可单独使用）',
  us:'我们（宾格）', we:'我们（主格）', who:'谁（可作主语）', whom:'谁（宾格）',
  can:'能；可以；金属罐', could:'过去能；可以（较委婉）',
  may:'可以（表示许可）；可能', might:'也许；可能（也用于间接引语表示过去的 may）',
  when:'什么时候；当……的时候', while:'在……期间；然而'
};

function validMatchProgress(data) {
  return validWordProgress(data) && Object.values(data).every(record =>
    Object.values(record.marks).every(mark => mark === 'ok'));
}

function matchMeaning(entry) {
  return matchMeanings[entry.word] || entry.meaning.replace(/（[^）]*[a-z][^）]*）/gi, '').trim();
}

function shuffleMatchCards(slots) {
  const shuffled = [...slots];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function renderWordMatch() {
  const back = href('返回本组词表', 'english-words', 'button secondary');
  if (!englishVocabulary) {
    if (!vocabularyLoading && !vocabularyError) loadEnglishVocabulary();
    return '<section class="panel">' + heading('单词消消乐', 'book', back)
      + (vocabularyError ? '<p role="alert">词库暂时未能加载。</p>' + action('重试', 'retry-english-words')
        : '<p role="status">正在加载本组词卡…</p>') + '</section>';
  }
  const {entries, groupLabels} = englishVocabulary;
  const words = entries.filter(e => e.group === drillGroup);
  const marks = matchProgress[drillGroup]?.marks || {};
  const solved = words.filter((_, i) => marks[i] === 'ok').length;
  const firstOpen = words.findIndex((_, i) => marks[i] !== 'ok');
  const groups = groupLabels.map((label, i) => [String(i + 1), label]);
  const header = '<section class="panel match-game"><div class="match-toolbar"><label>选择学习组<select id="match-group">'
    + options(groups, String(drillGroup)) + '</select></label>' + back + '</div>';
  const progress = '<progress aria-label="本组已消除的词对" max="' + words.length + '" value="' + solved + '"></progress>';
  if (firstOpen < 0) {
    matchBoard = null;
    return header + '<div class="match-result"><h2>全组消除完成</h2><p>已配对 ' + solved + ' / ' + words.length
      + ' 对</p>' + progress + '<div class="action-row">'
      + href('做本组语境填空', 'english-drill-' + drillGroup, 'button primary')
      + (drillGroup < groupLabels.length ? href('玩下一组', 'english-match-' + (drillGroup + 1), 'button secondary') : '')
      + action('再玩一次', 'restart-word-match') + '</div></div></section>';
  }
  const start = Math.floor(firstOpen / pairsPerBoard) * pairsPerBoard;
  if (matchBoard?.group !== drillGroup || matchBoard.start !== start) {
    const slots = words.slice(start, start + pairsPerBoard).map((_, i) => start + i);
    const en = shuffleMatchCards(slots);
    const zh = shuffleMatchCards(slots);
    if (en.length > 1 && en.every((slot, i) => zh[i] === slot)) zh.push(zh.shift());
    matchBoard = {group:drillGroup, start, en, zh, picks:{}, locked:false, message:''};
  }
  const board = matchBoard;
  const col = side => '<div class="match-column"><h3>' + (side === 'en' ? '英文' : '中文释义') + '</h3>'
    + board[side].map(slot => {
      if (marks[slot] === 'ok') return '<div class="match-space" aria-hidden="true"></div>';
      const entry = words[slot];
      const value = side === 'en' ? entry.word : matchMeaning(entry);
      return '<button type="button" class="match-tile" lang="' + (side === 'en' ? 'en' : 'zh-CN')
        + '" data-action="pick-word-match" data-side="' + side + '" data-value="' + slot
        + '" aria-pressed="' + (board.picks[side] === slot) + '">' + esc(value) + '</button>';
    }).join('') + '</div>';
  return header + '<div class="match-stage"><div class="match-count"><h2>第 ' + (start / pairsPerBoard + 1) + ' / '
    + Math.ceil(words.length / pairsPerBoard) + ' 盘</h2><strong>已配对 ' + solved + ' / ' + words.length + ' 对</strong></div>'
    + progress + '<div class="match-grid">' + col('en') + col('zh') + '</div>'
    + '<p class="match-feedback" role="status" aria-live="polite">' + esc(board.message) + '</p></div>'
    + '<div class="action-row">' + href('做本组语境填空', 'english-drill-' + drillGroup, 'button secondary') + '</div></section>';
}

function saveMatchProgress(record) {
  const previous = matchProgress;
  matchProgress = {...previous, [drillGroup]:record};
  if (persist(questions)) return true;
  matchProgress = previous;
  return false;
}

function pickWordMatch(button, value) {
  const board = matchBoard;
  const side = button.dataset.side;
  const slot = Number(value);
  if (page !== 'english-match' || !board || board.locked || !['en','zh'].includes(side)
      || !board[side].includes(slot) || matchProgress[drillGroup]?.marks[slot] === 'ok') return;
  const tile = (s, n) => view.querySelector('.match-tile[data-side="' + s + '"][data-value="' + n + '"]');
  const say = message => {
    board.message = message;
    const status = view.querySelector('.match-feedback');
    if (status) status.textContent = message;
  };
  const prior = board.picks[side];
  if (prior !== undefined) tile(side, prior)?.setAttribute('aria-pressed','false');
  if (prior === slot) {
    delete board.picks[side];
    say('');
    return;
  }
  board.picks[side] = slot;
  button.setAttribute('aria-pressed','true');
  const {en, zh} = board.picks;
  if (en === undefined || zh === undefined) {
    say(side === 'en' ? '再点对应的中文释义。' : '再点对应的英文。');
    return;
  }
  const correct = en === zh;
  if (correct) {
    const record = matchProgress[drillGroup] || {run:0, marks:{}};
    if (!saveMatchProgress({...record, marks:{...record.marks, [slot]:'ok'}})) {
      board.picks = {};
      render();
      return;
    }
  }
  board.locked = true;
  for (const [s, n] of Object.entries(board.picks)) {
    tile(s, n)?.classList.add(correct ? 'match-pop' : 'match-miss');
  }
  say(correct ? '配对成功！' : '这两张不对应，换一张再试。');
  setTimeout(() => {
    if (page !== 'english-match' || matchBoard !== board) return;
    board.locked = false;
    board.picks = {};
    render();
    const focusTarget = view.querySelector('.match-tile') || view.querySelector('.match-result a');
    focusTarget?.focus({preventScroll:true});
  }, correct ? 320 : 540);
}

function restartWordMatch() {
  const record = matchProgress[drillGroup];
  const words = englishVocabulary.entries.filter(e => e.group === drillGroup);
  if (!record || !words.every((_, i) => record.marks[i] === 'ok')) return;
  if (!saveMatchProgress({run:Math.max(Date.now(), record.run + 1), marks:{}})) return;
  matchBoard = null;
  render();
  view.querySelector('.match-tile')?.focus();
}
