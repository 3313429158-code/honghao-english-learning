import {node as h, button, choices, english as en} from '../forward-32-41-runtime/player.js';

const resultText = actual => actual ? '放行' : '拦停';
const heading = (text,id) => h('h2',{class:'engraving',id},text);

export default {
  action:'提交修正',
  initial:() => ({left:0, right:0, last:null, log:[], fault:null, result:null, run:0}),
  ready:(_t,d) => d.log.length === 4 && d.fault !== null && d.result !== null,
  incomplete:'先试齐四种组合。然后在航簿里选一笔故障记录，再改放行或拦停。',
  correct:(t,d) => d.fault === t.wrong && Boolean(d.result) === t.cases[d.fault].expected,
  feedback:(t,d) => d.fault === t.wrong ? '找对故障组合了，再核对这艘船该放行还是拦停。' : '这笔记录符合航令。逐一比较剩下的试航结果。'+t.hint,
  draw(t,d,ctx) {
    const index = d.left * 2 + d.right;
    const selected = t.cases[index];
    const last = d.last === null ? null : t.cases[d.last];
    const outcome = ctx.locked ? t.cases[d.fault].expected : last?.actual;
    const current = ctx.locked ? t.cases[d.fault] : selected;
    const labels = current.state.map((value,i)=>t.axes[i].states[value][0]);
    const status = outcome === undefined ? '船已就位' : resultText(outcome);
    const sail = labels.find(label=>label.endsWith(' sail'));
    const color = sail?.startsWith('Blue') ? 'blue' : sail?.startsWith('Red') ? 'red' : 'gold';
    const door = outcome === undefined ? 'ready' : outcome ? 'open' : 'hold';
    const landscape = h('div',{class:'trial-stage','data-result':door,'data-color':color,'data-run':d.run % 2},
      h('div',{class:'river-water','aria-hidden':'true'}),
      h('div',{class:'sky-arch','aria-hidden':'true'},h('div',{class:'sky-door'})),
      h('div',{class:'sky-boat','aria-hidden':'true'},h('div',{class:'sail'}),h('div',{class:'hull'})),
      h('span',{class:'stage-caption',role:'status'},ctx.locked ? '修正后：'+status : outcome === undefined ? status : '机器判定：'+status)
    );
    const controls = h('div',{class:'switches'},
      t.axes.map((axis,i)=>{
        const key = i === 0 ? 'left':'right';
        return h('div',{class:'switchset'},h('div',{class:'label'},axis.title),
          choices(axis.states.map(s=>s[0]),d[key],value=>ctx.change(s=>{
            s[key] = value;
            s.last = null;
          }),axis.title)
        );
      })
    );
    const test = button(d.log.includes(index) ? '再试这组' : '试跑当前组合',()=>ctx.change(state=>{
      state.last = index;
      state.run++;
      if (!state.log.includes(index)) state.log.push(index);
    }),{class:'trial-button','data-focus':'trial'});
    const rows = t.cases.map(({state,actual},i)=>{
      const tested = d.log.includes(i);
      const name = t.axes[0].states[state[0]][0] + ' · ' + t.axes[1].states[state[1]][0];
      if (!tested) return h('li',{class:'untested'},en(name),h('span',{},'待试航'));
      return h('li',{},button([en(name),h('span',{class:'entry-result'},resultText(actual))],()=>ctx.change(s=>{
        s.fault = i;
        s.result = null;
      }),{'aria-pressed':d.fault===i?'true':'false','data-focus':'log'+i,disabled:d.log.length<4}));
    });
    return h('div',{class:'gate-board'},
      h('section',{class:'dock','aria-labelledby':'dock-title'},heading('试航台','dock-title'),landscape,
        h('p',{class:'loadout',lang:'en'},labels.join('  ＋  ')),controls,test),
      h('section',{class:'log-sheet','aria-labelledby':'log-title'},
        h('div',{class:'log-top'},heading('试航簿','log-title'),h('span',{class:'trial-count'},'已试 '+d.log.length+' / 4')),
        h('ol',{class:'trial-log'},rows),
        h('p',{class:'repair-label'},d.log.length<4 ? '试齐四组后，选中有误的一笔。' : d.fault===null ? '点一笔有误的记录。' : '给这笔记录换上正确结果。'),
        d.fault !== null ? choices(['改为拦停','改为放行'],d.result,i=>ctx.change(s=>{s.result=i;}),'修正','zh-CN') : null
      )
    );
  }
};
