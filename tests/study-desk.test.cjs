const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'..');
function setup(saved=null){
  const values=new Map(saved?[['honghao-study-desk.v1',saved]]:[]);
  const node=()=>({append(){},setAttribute(){},addEventListener(){},classList:{toggle(){},add(){}},querySelector(){return node();},querySelectorAll(){return []},focus(){},hidden:false,textContent:''});
  const ctx=vm.createContext({console,Intl,Date,JSON,Map,Set,URL,URLSearchParams,Blob,crypto:webcrypto,setTimeout(){return 1},clearTimeout(){},localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},document:{querySelector:()=>node(),querySelectorAll:()=>[],createElement:()=>node(),body:node(),addEventListener(){}},window:{addEventListener(){}},location:{hash:''}});
  const html=fs.readFileSync(path.join(root,'honghao-study-desk.html'),'utf8');
  const core=html.match(/<script>([\s\S]*?)<\/script>/)[1].split("document.querySelector('#subject-nav').innerHTML")[0];
  vm.runInContext(core,ctx);
  for (const asset of ['study-word-practice.js', 'study-word-match.js', 'study-weekend-grammar.js']) {
    vm.runInContext(fs.readFileSync(path.join(root,asset),'utf8'),ctx);
  }
  const extra=fs.readFileSync(path.join(root,'study-desk.js'),'utf8').replace(/\r?\nroute\(\);\r?\nloadManifest\(\);\s*$/,'');
  vm.runInContext(extra,ctx);
  return {ctx,values,run:s=>vm.runInContext(s,ctx)};
}
const pack=s=>JSON.parse(fs.readFileSync(path.join(root,'study-data',s+'.json'),'utf8'));
test('all packs reuse v1 validation, empty histories, 10 geometry + 27 formulas',()=>{
  const e=setup();for(const s of ['math','english']){e.ctx.pack=pack(s);const r=e.run('importStudyPack(pack,pack.subject)');assert.equal(r.added,pack(s).questions.length);}
  assert.equal(e.run('questions.filter(q=>q.classroom&&q.subject==="math").length'),37);
  assert.equal(e.run('questions.filter(q=>q.classroom).every(q=>validQuestion(q)&&q.history.length===0&&q.level===0&&q.variant.length===3)'),true);
  assert.equal(e.run('questions.filter(q=>q.id.startsWith("math-geo")).every(q=>q.figures.length>0)'),true);
});
test('duplicate imports preserve notes, history, due, mastery, preferences and old IDs',()=>{
  const e=setup();e.ctx.pack=pack('math');e.run('persist(questions); importStudyPack(pack,"math")');
  e.run('updateQuestion(pack.questions[0].id,{note:"测试笔记",level:3,due:"2026-12-20",history:[{day:"2026-12-03",correct:true,variant:false,response:"测试作答"}]})');
  const before=e.run('JSON.stringify({questions,preferences})');const result=e.run('importStudyPack(pack,"math")');
  assert.equal(result.added,0);assert.equal(result.skipped,37);assert.equal(e.run('JSON.stringify({questions,preferences})'),before);
  const restored=setup(e.values.get('honghao-study-desk.v1'));
  assert.equal(restored.run('questions.find(q=>q.id=== "math-geo-20261130-1").note'),'测试笔记');
  assert.equal(restored.run('initialError'),'');
});
test('old array and v1 object records load without replacing any learning state',()=>{
  const initial=setup();initial.run('persist(questions)');const data=JSON.parse(initial.values.get('honghao-study-desk.v1'));
  for(const saved of [JSON.stringify(data.questions),JSON.stringify({questions:data.questions,preferences:data.preferences})]){
    const e=setup(saved);assert.equal(e.run('initialError'),'');assert.equal(e.run('questions.length'),data.questions.length);assert.equal(e.run('library.length'),0);assert.equal(e.run('Object.keys(drafts).length'),0);
  }
});
test('bad or cross-subject pack fails atomically and duplicate IDs skip',()=>{
  const e=setup();e.ctx.pack=pack('math');const before=e.run('JSON.stringify(questions)');assert.throws(()=>e.run('importStudyPack(pack,"english")'));assert.equal(e.run('JSON.stringify(questions)'),before);
  e.run('pack.questions[1].answer=""');assert.throws(()=>e.run('importStudyPack(pack,"math")'));assert.equal(e.run('JSON.stringify(questions)'),before);
  e.ctx.pack=pack('math');e.run('pack.questions.push(pack.questions[0])');const r=e.run('importStudyPack(pack,"math")');assert.equal(r.added,37);assert.equal(r.skipped,1);
});
test('cross-grade knowledge lookup, manual toc, local drafts and library survive v1 roundtrip',()=>{
  const e=setup();e.run(`library=[{id:'test-book',title:'测试教材',subject:'math',grade:'七年级',term:'下册',edition:'测试版',kind:'link',url:'https://example.org/test.pdf',page:2,totalPages:4,updated:new Date().toISOString(),bookmarks:[2],toc:[{id:'midline',title:'三角形的中位线',page:2,keywords:'中点,辅助线'}]}]; shelfFilter.grade='九年级'; drafts={'demo-reciprocal':'测试草稿'};persist(questions)`);
  assert.equal(e.run('findChapters("三角形中位线").length'),1);assert.equal(e.run('findChapters("辅助线")[0].chapter.page'),2);
  assert.equal(e.run('validLibrary(library)'),true);assert.throws(()=>e.run('parseTOC("坏目录 | 99 | 中位线",4)'));
  const re=setup(e.values.get('honghao-study-desk.v1'));assert.equal(re.run('library[0].page'),2);assert.equal(re.run('library[0].bookmarks[0]'),2);assert.equal(re.run('drafts["demo-reciprocal"]'),'测试草稿');
});
test('two tabs cannot silently overwrite local learning state',()=>{
  const e=setup();e.values.set('honghao-study-desk.v1','{"changed":true}');assert.equal(e.run('persist(questions)'),false);assert.equal(e.values.get('honghao-study-desk.v1'),'{"changed":true}');
});
test('importing old v1 backups preserves the new library and existing records',async()=>{
  const e=setup();e.run('page="home"; persist(questions)');
  const old=JSON.parse(e.values.get('honghao-study-desk.v1'));old.app='honghao-study-desk';old.version=1;delete old.library;delete old.drafts;
  e.run(`library=[{id:'test-book',title:'测试教材',subject:'math',grade:'八年级',term:'下册',edition:'测试版',kind:'link',url:'https://example.org/test.pdf',page:2,totalPages:4,updated:new Date().toISOString(),bookmarks:[2],toc:[]}];persist(questions)`);
  e.ctx.file={size:JSON.stringify(old).length,text:async()=>JSON.stringify(old)};
  const count=e.run('questions.length');await e.run('importBackup(file)');
  assert.equal(e.run('questions.length'),count);assert.equal(e.run('library[0].page'),2);assert.equal(e.run('initialError'),'');
});
test('full grammar passages and five-blank classroom passage retained',()=>{
  const en=pack('english');for(const y of [2022,2023,2024,2025,2026]){const qs=en.questions.filter(q=>q.id.startsWith('english-sz'+y));assert.equal(qs.length,10);assert.ok(qs.every(q=>q.question.length>800));}
  for(const n of [1,2,3,4,5]){const q=en.questions.find(q=>q.id==='english-review1127-m'+n);assert.ok(q.question.includes('Last Saturday')&&q.question.includes('We all enjoyed the trip.'));}
});

test('each matching group has all 32 pairs together, distinct answer labels and 32 audio clips', async () => {
  const desk = setup();
  desk.ctx.AbortController = AbortController;
  desk.ctx.fetch = async url => ({
    ok: true,
    json: async () => JSON.parse(fs.readFileSync(path.join(root, url.split('?')[0]), 'utf8'))
  });
  await desk.run('loadEnglishVocabulary()');
  const groups = desk.run('englishVocabulary.groupLabels.length');
  assert.equal(groups, 50);
  for (let group = 1; group <= groups; group++) {
    desk.run('drillGroup = ' + group + '; prepareMatchAudio(drillGroup)');
    await new Promise(setImmediate);
    const markup = desk.run('renderWordMatch()');
    assert.equal((markup.match(/class="match-tile"/g) || []).length, 64);
    assert.equal(desk.run('new Set(matchBoard.en).size'), 32);
    assert.equal(desk.run('new Set(matchBoard.zh).size'), 32);
    assert.equal(desk.run('new Set(matchBoard.words.map(matchMeaning)).size'), 32);
    assert.equal(desk.run('matchBoard.words.every(entry => matchAudioPack.clips[entry.word]?.length > 0)'), true);
  }
});

test('hearing a word twice keeps it selected, mistakes stay on the board, old progress resumes', async () => {
  const oldDesk = setup();
  oldDesk.run("matchProgress = {1:{run:0,marks:{0:'ok',1:'ok',2:'ok',3:'ok'}}}; persist(questions)");
  const desk = setup(oldDesk.values.get('honghao-study-desk.v1'));
  desk.ctx.fetch = async () => ({ok:true, json:async () => pack('english-words')});
  await desk.run('loadEnglishVocabulary()');
  desk.ctx.clips = pack('word-audio/01');
  desk.run("page = 'english-match'; matchAudioPack = {group:1, clips, loading:false}");
  const board = () => desk.run('renderWordMatch()');
  assert.equal((board().match(/class="match-tile"/g) || []).length, 56);
  const played = [];
  desk.ctx.document.createElement = () => ({
    pause() {},
    play() { played.push(this.src); return Promise.resolve(); }
  });
  let finishPair;
  desk.ctx.setTimeout = callback => { finishPair = callback; return 1; };
  const pick = (side, slot) => desk.run(
    'pickWordMatch({dataset:{side:' + JSON.stringify(side) + '},setAttribute(){}}, ' + slot + ')'
  );
  pick('en', 31);
  pick('en', 31);
  const sound = desk.run("matchAudioPack.clips[matchBoard.words[31].word]");
  assert.deepEqual(played, Array(2).fill('data:audio/mpeg;base64,' + sound));
  assert.equal(desk.run('matchBoard.picks.en'), 31);
  pick('zh', 30);
  finishPair();
  assert.equal((board().match(/class="match-tile"/g) || []).length, 56);
  pick('zh', 31);
  pick('en', 31);
  finishPair();
  assert.equal((board().match(/class="match-tile"/g) || []).length, 54);
  const resumed = setup(desk.values.get('honghao-study-desk.v1'));
  assert.equal(resumed.run('Object.keys(matchProgress[1].marks).length'), 5);
  assert.equal(resumed.run('matchProgress[1].marks[31]'), 'ok');
});

function weekendLesson(desk) {
  desk.ctx.lesson = pack('weekend-grammar-1127');
  desk.run("weekendPassages = lesson; page = 'english-weekend'; weekendTab = 'A'");
  return desk.ctx.lesson;
}
function turnIn(desk, passage, entries) {
  desk.ctx.testPassageForm = {
    dataset:{passage:passage.id},
    elements:{namedItem(name) {
      const index = passage.questions.findIndex(q => 'blank-' + q.number === name);
      return {value:entries[index], focus(){}};
    }}
  };
  desk.run('submitWeekendPassage(testPassageForm)');
}

test('weekend homework grades only a complete passage and saves just its mistakes once', () => {
  const desk = setup();
  const [a,b,c] = weekendLesson(desk);
  assert.deepEqual([a,b,c].map(p => p.questions.length), [10,10,10]);
  for (const passage of [a,b,c]) {
    assert.deepEqual([...passage.paragraphs.join(' ').matchAll(/\[\[(\d+)\]\]/g)].map(m=>+m[1]), passage.questions.map(q=>q.number));
    assert.ok(passage.questions.every(q => q.clue && q.note && q.explanation));
  }
  const before = desk.run('questions.length');
  const answers = a.questions.map(q => q.answers[0]);
  answers[2] = '';
  turnIn(desk, a, answers);
  assert.equal(desk.run('weekendRecord(lesson[0]).submitted'), false);
  assert.equal(desk.run('questions.length'), before);
  assert.doesNotMatch(desk.run('renderWeekendGrammar()'), /笔记抄这句|本篇批改/);
  answers[2] = 'taste';
  answers[4] = '  TO   DISCOVER ';
  answers[6] = '?';
  turnIn(desk, a, answers);
  assert.equal(desk.run('weekendResults(lesson[0]).filter(r=>r.status==="right").length'), 8);
  assert.equal(desk.run('weekendRecord(lesson[1]).submitted'), false);
  assert.equal(desk.run('weekendRecord(lesson[2]).submitted'), false);
  assert.equal(desk.run('questions.length'), before + 2);
  assert.equal(desk.run('questions.every(validQuestion)'), true);
  assert.equal((desk.run('renderWeekendGrammar()').match(/笔记抄这句/g)||[]).length, 10);
  desk.run("weekendTab = 'ERRORS'");
  assert.match(desk.run('renderWeekendGrammar()'), /taste → <b>tasty/);
  assert.match(desk.run('renderWeekendGrammar()'), /暂时不会 → <b>what/);
  turnIn(desk, a, answers);
  assert.equal(desk.run('getQuestion("english-sz2023-38").history.length'), 1);
  const restored = setup(desk.values.get('honghao-study-desk.v1'));
  weekendLesson(restored);
  assert.equal(restored.run('weekendRecord(lesson[0]).answers[2]'), 'taste');
  assert.equal(restored.run('weekendRecord(lesson[0]).submitted'), true);
});

test('the original multi-answer keys and classroom decisions survive whole-passage grading', () => {
  const desk = setup();
  const [,b,c] = weekendLesson(desk);
  const answers = b.questions.map(q => q.answers[0]);
  const before = desk.run('questions.length');
  answers[1] = 'foster';
  answers[8] = 'yet';
  turnIn(desk,b,answers);
  assert.equal(desk.run('weekendResults(lesson[1]).filter(r=>r.status==="pending").length'), 1);
  assert.equal(desk.run('questions.length'), before);
  desk.run("decideWeekendAnswer('right')");
  assert.equal(desk.run('weekendResults(lesson[1]).every(r=>r.status==="right")'), true);
  assert.equal(desk.run('questions.length'), before);
  assert.equal(desk.run("weekendGrade(lesson[1].questions[1],'promote','')"), 'right');
  const third = c.questions.map(q => q.answers[0]);
  third[4] = 'that';
  third[6] = 'should be eaten';
  turnIn(desk,c,third);
  assert.equal(desk.run('weekendResults(lesson[2]).filter(r=>r.status==="wrong").length'), 1);
  assert.equal(desk.run('questions.length'), before + 1);
  assert.equal(desk.run('questions.every(validQuestion)'), true);
});

test('a rejected classroom alternative updates the same imported question without losing its notes', () => {
  const desk=setup();
  const [,b] = weekendLesson(desk);
  desk.ctx.bank = pack('english');
  desk.run("importStudyPack(bank,'english'); updateQuestion('english-sz2022-37',{note:'课堂前的笔记'})");
  const total=desk.run('questions.length');
  const answers=b.questions.map(q=>q.answers[0]);
  answers[1]='at';
  turnIn(desk,b,answers);
  desk.run("decideWeekendAnswer('wrong'); decideWeekendAnswer('wrong')");
  assert.equal(desk.run('questions.length'),total);
  assert.equal(desk.run("getQuestion('english-sz2022-37').note"),'课堂前的笔记');
  assert.equal(desk.run("getQuestion('english-sz2022-37').history.length"),1);
});
