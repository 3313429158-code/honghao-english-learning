const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'..');
function setup(saved=null){
  const values=new Map(saved?[['honghao-study-desk.v1',saved]]:[]);
  const node=()=>({append(){},setAttribute(){},addEventListener(){},classList:{toggle(){}},querySelector(){return node();},querySelectorAll(){return []},focus(){},hidden:false,textContent:''});
  const ctx=vm.createContext({console,Intl,Date,JSON,Map,Set,URL,Blob,crypto:webcrypto,setTimeout(){return 1},clearTimeout(){},localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},document:{querySelector:()=>node(),querySelectorAll:()=>[],createElement:()=>node(),body:node(),addEventListener(){}},window:{addEventListener(){}},location:{hash:''}});
  const html=fs.readFileSync(path.join(root,'honghao-study-desk.html'),'utf8');
  const core=html.match(/<script>([\s\S]*?)<\/script>/)[1].split("document.querySelector('#subject-nav').innerHTML")[0];
  vm.runInContext(core,ctx);
  const extra=fs.readFileSync(path.join(root,'study-desk.js'),'utf8').replace(/\nroute\(\);\nloadManifest\(\);\s*$/,'');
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
