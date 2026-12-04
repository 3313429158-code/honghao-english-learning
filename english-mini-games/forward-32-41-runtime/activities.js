import {node as h, button, english as en, choices, same} from './player.js';

const label = text => h('p', {class:'label'}, text);
const section = (title, content, className = '') => h('div', {class:className}, label(title), content);
const mod = (...children) => h('div', {class:'mod'}, children);
const scene = (classes, ...children) => h('div', {class:'scene ' + classes}, children);
const options = (task, draft, ctx, field, name) => choices(task[field], draft[field], i => ctx.change(d => {d[field] = i;}), name);

const moveNames = {left:'向左',right:'向右',up:'向上',down:'向下',in:'推进去',out:'拉出来',around:'旋转',over:'翻面'};
const moves = {
  left:'←', right:'→', up:'↑', down:'↓',
  in:'⇥', out:'⇤', around:'⟳', over:'↶'
};
const breakfast = {
  action:'送上餐盘',
  initial:() => ({tool:null, move:null}),
  ready:(_t, d) => d.tool !== null && d.move !== null,
  correct:(t,d) => t.tool === t.tools[d.tool] && t.move === t.moves[d.move],
  feedback:(t,d) => t.tool !== t.tools[d.tool] ? t.hint + ' 先核对动作是哪一类。' : t.hint + ' 再核对移动的方向。',
  draw(t,d,ctx) {
    const tool = t.tools[d.tool] || '';
    const move = t.moves[d.move] || '';
    return mod(
      scene('breakfast', h('div', {class:'motion-stage', 'data-move':move, 'aria-hidden':'true'}, h('div', {class:'motion-food'}, t.prop)),
        h('div', {}, label('餐台上的动作预演'), h('p', {class:'scene-output',lang:'en'}, [tool, move && moves[move]].filter(Boolean).join(' ')))),
      section('① 拨手柄选动作', choices(t.tools,d.tool,i => ctx.change(s => {s.tool = i;}),'动作')),
      section('② 拨方向盘试跑', choices(t.moves.map(key => moves[key]), d.move, i => ctx.change(item => {item.move = i;}), '位移','zh-CN',t.moves.map(key => moveNames[key])))
    );
  }
};
const field = {
  action:'装裱标本',
  initial:() => ({reject:[]}),
  ready:(_t,d) => d.reject.length === 3,
  incomplete:'翻看四张标本，划掉三张不符合全部条件的标本。',
  correct:(t,d) => !d.reject.includes(t.answer),
  draw(t,d,ctx) {
    const grid = h('div', {class:'folio',role:'group','aria-label':'标本卡'},
      t.cards.map((item,i) => button([
        h('strong',{class:'spec-name',lang:'en'}, item.name),
        h('span',{class:'spec-traits',lang:'en'}, item.traits.join(' · '))
      ], () => ctx.change(state => {
        if (state.reject.includes(i)) state.reject = state.reject.filter(card => card !== i);
        else if (state.reject.length < 3) state.reject.push(i);
      }), {class:'specimen', 'aria-pressed':d.reject.includes(i) ? 'true' : 'false', 'data-focus':'spec'+i})));
    const left = t.cards.filter((_item,i) => !d.reject.includes(i));
    return mod(grid, scene('field-scene', label('待装裱'), h('p',{class:'scene-output',lang:'en'},left.map(card => card.name).join(' / '))));
  }
};
const comic = {
  action:'试播分镜',
  initial:() => ({connector:null, flip:false, turned:false}),
  ready:(_t,d) => d.connector !== null && d.turned,
  incomplete:'先点一次分镜轨道，确认前后顺序，再插入连接词。',
  correct:(t,d) => d.flip === t.flip && t.connector === t.connectors[d.connector],
  feedback:(t,d) => t.hint + (t.flip !== d.flip ? ' 检查前后分镜的关系。' : ' 检查连接词。'),
  draw(t,d,ctx) {
    const [a,b] = d.flip ? t.panels.slice().reverse() : t.panels;
    const selected = t.connectors[d.connector] || '…';
    const leftLead = selected === 'Because';
    const upper = text => text.charAt(0).toUpperCase() + text.slice(1);
    const output = leftLead ? 'Because ' + a + ', ' + b + '.' : upper(a) + ', ' + selected.toLowerCase() + ' ' + b + '.';
    return mod(
      scene('comic', label('分镜轨道'), h('div',{class:'wire'},en(a),h('i',{'aria-hidden':'true'},'⟶'),en(b)),
        h('p',{class:'scene-output',lang:'en'},output)),
      h('div',{class:'row'},button('交换前后分镜', () => ctx.change(s => {s.flip = !s.flip; s.turned = true;}),{class:'prop','data-focus':'flip'}),
        button('确认当前顺序', () => ctx.change(s => {s.turned = true;}),{class:'prop','aria-pressed':d.turned ? 'true' : 'false','data-focus':'keep'})),
      section('插入对白连接片', choices(t.connectors,d.connector,i => ctx.change(s => {s.connector = i;}),'连接片'))
    );
  }
};
const glyphs = {circle:'○ 圈',cross:'╳ 划掉',underline:'▁ 画线',star:'☆ 标星'};
const marks = {
  action:'检查标记',
  initial:() => ({pen:null, marks:{}}),
  ready:(t,d) => Object.keys(d.marks).length >= t.count,
  incomplete:'墙上还有英文指令没完成。选笔刷，再点要标注的词。',
  correct:(t,d) => same(Object.entries(d.marks).sort(), Object.entries(t.answer).sort()),
  draw(t,d,ctx) {
    return mod(
      section('先拿一支笔', choices(t.pens.map(p => glyphs[p]), d.pen, i => ctx.change(s => {s.pen = i;}), '笔刷','zh-CN')),
      scene('chalk', label('再点墙上的词。用同一支笔再点一次可以擦掉。'),
        h('div',{class:'mark-grid'},t.words.map((word,i) =>
          button(en(word),() => ctx.change(s => {
            if (s.pen === null) return;
            const key = t.pens[s.pen];
            if (s.marks[i] === key) delete s.marks[i];
            else s.marks[i] = key;
          }), {class:'tile','data-mark':d.marks[i],'aria-label':word + (d.marks[i] ? ' · ' + glyphs[d.marks[i]] : ''),'data-focus':'word'+i}))))
    );
  }
};
const journalSentences = text => text.trim().toLowerCase().replaceAll('’', "'").replace(/\s+/g,' ').split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
const journal = {
  action:'贴上游记',
  initial:() => ({draft:''}),
  ready:(_t,d) => Boolean(d.draft.trim()),
  incomplete:'在手账里先写两句英文。',
  correct(t,d) {
    const sentences = journalSentences(d.draft);
    return sentences.length === 2 && sentences.every((sentence,i) => t.patterns[i].test(sentence));
  },
  feedback(t,d) {
    const sentences = journalSentences(d.draft);
    if (sentences.length !== 2) return '需要两句英文。句子之间用英文句号隔开。';
    if (!t.patterns[0].test(sentences[0])) return '检查第一句的地点。可以写 I went to… 或 I visited…。';
    return '检查第二句的动作和过去式。写 I＋线索里的过去式，可以加 Then。';
  },
  draw(t,d,ctx) {
    const box = h('textarea', {id:'journal-entry',maxlength:380,spellcheck:'false',lang:'en',autocomplete:'off',
      oninput:e => ctx.change(s => {s.draft = e.target.value;},false),'data-focus':'journal'});
    box.value = d.draft;
    return scene('journal', h('label',{for:'journal-entry'},'把线索写成两句英文'),
      h('ul',{}, t.notes.map(item => h('li',{lang:'en'},item))), box);
  }
};
const felt = {
  action:'缝上词条',
  initial:() => ({open:[], line:null}),
  ready:(t,d) => d.open.includes(t.day) && d.line !== null,
  incomplete:'先翻开题目指定的那天，再选一条英语针脚。',
  correct:(t,d) => t.answer === t.line[d.line],
  draw(t,d,ctx) {
    return mod(
      scene('felt', label('翻开星期毛毡袋'), h('div',{class:'reel'},t.days.map((day,i) =>
        button(en(d.open.includes(i) ? t.clues[i] : day), () => ctx.change(s => {
          if (s.open.includes(i)) s.open = s.open.filter(k => k !== i);
          else s.open.push(i);
        }), {
          class:d.open.includes(i) ? 'open' : '', 'aria-expanded':d.open.includes(i) ? 'true' : 'false',
          'aria-label':day + (d.open.includes(i) ? ' · ' + t.clues[i] : ''), 'data-focus':'day'+i
        }))),
        h('p',{class:'scene-output',lang:'en'},d.line == null ? '' : t.line[d.line])),
      section('用一句完整的话缝好这一天',options(t,d,ctx,'line','英文针脚'),'choose-line')
    );
  }
};
const bricks = {
  action:'扣合积木',
  initial:() => ({head:null,tail:null}),
  ready:(_t,d) => d.head !== null && d.tail !== null,
  correct:(t,d) => t.word === t.head[d.head] + t.tail[d.tail],
  draw(t,d,ctx) {
    const a = t.head[d.head], b = t.tail[d.tail];
    return mod(
      scene('crane', label('将两块积木扣在一起'), h('div',{class:'brick-pair'},en(a || '…'),en(b || '…')),
        h('p',{class:'scene-output',lang:'en'},a && b ? a+b : '')),
      h('div',{class:'two'},section('左边的积木',options(t,d,ctx,'head','左积木')),
        section('右边的积木',options(t,d,ctx,'tail','右积木')))
    );
  }
};
const clay = {
  action:'检查词章',
  initial:() => ({slot:null, forms:[null,null]}),
  ready:(_t,d) => d.forms.every(i => i !== null),
  correct:(t,d) => t.answer.every((word,i) => word === t.forms[d.forms[i]]),
  incomplete:'先点时间槽，再盖一枚词章。两个时间槽都要盖章。',
  draw(t,d,ctx) {
    return mod(
      scene('timeline', t.lines.map((line,i) => button([
        h('small',{lang:'en'},line),h('strong',{lang:'en'},t.forms[d.forms[i]] || '_____')
      ], () => ctx.change(s => {s.slot = i;}),{'aria-pressed':d.slot === i ? 'true' : 'false','data-focus':'slot'+i}))),
      section(d.slot === null ? '先选择上面的时间槽' : '给选中的时间槽盖词章',
        choices(t.forms, d.forms[d.slot], i => ctx.change(s => {
          if (s.slot !== null) s.forms[s.slot] = i;
        }), '词章'))
    );
  }
};
const puppet = {
  action:'开麦演出',
  initial:() => ({person:null, line:null}),
  ready:(_t,d) => d.person !== null && d.line !== null,
  correct:(t,d) => t.people[d.person] === t.person && t.line[d.line] === t.answer,
  feedback:(t,d) => t.people[d.person] !== t.person ? '检查哪位演员有这个需求。' + t.hint : t.hint,
  draw(t,d,ctx) {
    return mod(
      scene('puppet', h('p',{class:'scene-name'},'把麦克风给应当开口的人'), h('div',{class:'mic-rig'},t.people.map((p,i) =>
        button(en(p),() => ctx.change(s => {s.person = i;}), {'aria-pressed':d.person === i ? 'true':'false','data-focus':'actor'+i}))),
        h('p',{class:'scene-output',lang:'en'},d.line === null || d.person === null ? '' : t.people[d.person] + ': ' + t.line[d.line])),
      section('送出合适的台词',options(t,d,ctx,'line','台词'),'choose-line')
    );
  }
};
const ink = {
  action:'提交见闻',
  initial:() => ({verdict:null, evidence:null}),
  ready:(_t,d) => d.verdict !== null && d.evidence !== null,
  correct:(t,d) => t.verdict === d.verdict && t.evidence === d.evidence,
  draw(t,d,ctx) {
    return mod(
      section('给结论盖印',choices(['符合原文','与原文相反','原文没说'],d.verdict,i => ctx.change(s => {s.verdict=i;}),'判断印','zh-CN'),'ink-verdict'),
      scene('ink-sheet', section('圈出一句依据，或勾选「没有一句能证明」',
        h('div',{class:'choices',role:'group','aria-label':'依据'},[...t.lines,'没有一句能证明'].map((text,i) =>
          button(h('span',{lang:i===t.lines.length?'zh-CN':'en'},text),() => ctx.change(s => {s.evidence=i;}),
            {class:'choice','aria-pressed':i===d.evidence?'true':'false','data-focus':'evidence'+i})))))
    );
  }
};
export const activities = {breakfast, field, comic, marks, journal, felt, bricks, clay, puppet, ink};
