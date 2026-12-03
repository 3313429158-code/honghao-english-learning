/* The entire learning group shares one matching board. */
let matchProgress = {};
let matchBoard = null;
let matchAudioPack = null;
let matchPlayer = null;
let matchSpeech = null;
let matchAudioSequence = 0;

function prepareMatchAudio(group) {
  if (matchAudioPack?.group === group) return matchAudioPack;
  const pack = {group, loading:true, clips:null};
  matchAudioPack = pack;
  const url = 'study-data/word-audio/' + String(group).padStart(2, '0') + '.json?v=20261203-audio';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  fetch(url, {signal:controller.signal})
    .then(response => {
      if (!response.ok) throw new Error();
      return response.json();
    })
    .then(clips => { pack.clips = clips; })
    .catch(() => { /* A device voice can read the words when the audio pack is unavailable. */ })
    .finally(() => {
      clearTimeout(timeout);
      pack.loading = false;
      if (page === 'english-match' && matchAudioPack === pack) render();
    });
  return pack;
}

function stopMatchSound() {
  matchAudioSequence++;
  if (matchPlayer) matchPlayer.pause();
  if (matchSpeech) {
    matchSpeech = null;
    window.speechSynthesis.cancel();
  }
}

function pronounceMatchWord(word) {
  stopMatchSound();
  const sequence = matchAudioSequence;
  const reportFailure = () => {
    if (sequence === matchAudioSequence) notify('暂时无法播放读音，请检查浏览器声音设置后再点一次。', true);
  };
  const speakOnDevice = () => {
    if (sequence !== matchAudioSequence) return;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return reportFailure();
    const speech = new SpeechSynthesisUtterance(word.replace(/\s*\/\s*/g, ', '));
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => /^en-US$/i.test(v.lang)) || voices.find(v => /^en\b/i.test(v.lang));
    if (voice) speech.voice = voice;
    speech.lang = voice?.lang || 'en-US';
    speech.rate = .9;
    speech.onend = () => { if (matchSpeech === speech) matchSpeech = null; };
    speech.onerror = reportFailure;
    matchSpeech = speech;
    window.speechSynthesis.speak(speech);
  };
  const clip = matchAudioPack?.clips?.[word];
  if (!clip) return speakOnDevice();
  if (!matchPlayer) {
    matchPlayer = document.createElement('audio');
    matchPlayer.id = 'match-pronunciation';
    matchPlayer.hidden = true;
    document.body.append(matchPlayer);
  }
  matchPlayer.src = 'data:audio/mpeg;base64,' + clip;
  matchPlayer.play().catch(speakOnDevice);
}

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
  fine:'晴朗的；罚款', quite:'相当；完全', rather:'宁愿（would ___）；相当',
  her:'她（宾格）；她的（后接名词）', hers:'她的（可单独使用）',
  my:'我的（后接名词）', mine:'我的（可单独使用）；矿井',
  their:'他们的（后接名词）', theirs:'他们的（可单独使用）',
  your:'你的；你们的（后接名词）', yours:'你的；你们的（可单独使用）',
  us:'我们（宾格）', we:'我们（主格）', who:'谁（可作主语）', whom:'谁（宾格）',
  can:'能；可以；金属罐', could:'过去能；可以（较委婉）',
  may:'可以（表示许可）；可能', might:'也许；may 的过去式',
  when:'什么时候；当……的时候', while:'在……期间；然而',
  human:'人类；人类的', person:'一个人；个人', disease:'疾病（常指具体的一种病）', illness:'患病；身体不适的状态',
  pity:'可惜；令人遗憾的事', regret:'遗憾；懊悔', problem:'需要解决的问题；难题', question:'提出的问题；问句',
  hello:'你好（五个字母）', hi:'嗨；你好（两个字母）', maybe:'也许（五个字母）', perhaps:'或许（七个字母）',
  he:'他（主格）', him:'他（宾格）', I:'我（主格）', me:'我（宾格）',
  our:'我们的（后接名词）', ours:'我们的（可单独使用）', them:'他们（宾格）', they:'他们（主格）'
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
    prepareMatchAudio(drillGroup);
    if (!vocabularyLoading && !vocabularyError) loadEnglishVocabulary();
    return '<section class="panel">' + heading('单词消消乐', 'book', back)
      + (vocabularyError ? '<p role="alert">词库暂时未能加载。</p>' + action('重试', 'retry-english-words')
        : '<p role="status">正在加载本组词卡…</p>') + '</section>';
  }
  const {entries, groupLabels} = englishVocabulary;
  const words = entries.filter(e => e.group === drillGroup);
  const marks = matchProgress[drillGroup]?.marks || {};
  const solved = words.filter((_, i) => marks[i] === 'ok').length;
  const groups = groupLabels.map((label, i) => [String(i + 1), label]);
  const header = '<section class="panel match-game"><div class="match-toolbar"><label>选择学习组<select id="match-group">'
    + options(groups, String(drillGroup)) + '</select></label>' + back + '</div>';
  const progress = '<progress aria-label="本组已消除的词对" max="' + words.length + '" value="' + solved + '"></progress>';
  if (solved === words.length) {
    matchBoard = null;
    return header + '<div class="match-result"><h2>全组消除完成</h2><p>已配对 ' + solved + ' / ' + words.length
      + ' 对</p>' + progress + '<div class="action-row">'
      + href('做本组语境填空', 'english-drill-' + drillGroup, 'button primary')
      + (drillGroup < groupLabels.length ? href('玩下一组', 'english-match-' + (drillGroup + 1), 'button secondary') : '')
      + action('再玩一次', 'restart-word-match') + '</div></div></section>';
  }
  const pack = prepareMatchAudio(drillGroup);
  if (pack.loading) return header + '<p class="match-feedback" role="status">正在加载本组词卡和读音…</p></section>';
  if (matchBoard?.group !== drillGroup) {
    const slots = words.map((_, i) => i).filter(i => marks[i] !== 'ok');
    const en = shuffleMatchCards(slots);
    const zh = shuffleMatchCards(slots);
    if (en.length > 1 && en.every((slot, i) => zh[i] === slot)) zh.push(zh.shift());
    matchBoard = {group:drillGroup, words, en, zh, picks:{}, locked:false, message:''};
  }
  const board = matchBoard;
  const col = side => '<div class="match-pane"><h3>' + (side === 'en' ? '英文 · 点词听读音' : '中文释义') + '</h3><div class="match-column">'
    + board[side].map(slot => {
      const entry = words[slot];
      const value = esc(side === 'en' ? entry.word : matchMeaning(entry));
      const lang = side === 'en' ? 'en' : 'zh-CN';
      if (marks[slot] === 'ok') {
        return '<button type="button" class="match-space" lang="' + lang
          + '" disabled aria-hidden="true">' + value + '</button>';
      }
      return '<button type="button" class="match-tile" lang="' + lang
        + '" data-action="pick-word-match" data-side="' + side + '" data-value="' + slot
        + '" aria-pressed="' + (board.picks[side] === slot) + '">' + value + '</button>';
    }).join('') + '</div></div>';
  return header + '<div class="match-stage"><div class="match-count"><h2>整组配对</h2>'
    + '<p class="match-feedback" role="status">' + esc(board.message) + '</p>'
    + '<strong>已配对 ' + solved + ' / ' + words.length + ' 对</strong></div>' + progress
    + '<div class="match-grid">' + col('en') + col('zh') + '</div></div>'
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
  if (page !== 'english-match' || !board || !['en','zh'].includes(side)
      || !board[side].includes(slot) || matchProgress[drillGroup]?.marks[slot] === 'ok') return;
  if (side === 'en') pronounceMatchWord(board.words[slot].word);
  if (board.locked) return;
  const tile = (s, n) => view.querySelector('.match-tile[data-side="' + s + '"][data-value="' + n + '"]');
  const say = message => {
    board.message = message;
    const status = view.querySelector('.match-feedback');
    if (status) status.textContent = message;
  };
  const prior = board.picks[side];
  // Replaying a word keeps it selected for the following Chinese card.
  if (prior === slot && side === 'en') return;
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
