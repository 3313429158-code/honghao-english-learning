export const areas = [
  {name:'同拍开桥', rule:'down', detail:'符文按下时，桥亮起'},
  {name:'守住机关', rule:'down', detail:'符文按下时，桥亮起'},
  {name:'松手余光', rule:'pulse', detail:'上一拍按住、这一拍松开时，桥亮起'},
  {name:'反向石锁', rule:'up', detail:'符文松开时，桥亮起'},
];

export const colors = {
  amber:{name:'amber',cn:'琥珀',hex:'#ffc66f'},
  jade:{name:'jade',cn:'翡翠',hex:'#8deb9c'},
  blue:{name:'blue',cn:'碧蓝',hex:'#88d5ff'},
  silver:{name:'silver',cn:'银白',hex:'#e1e9f8'},
};

const row = (en, zh, keyword, allowed, down = [], up = []) => ({en, zh, keyword, allowed, down, up});
const exact = set => [0,1,2,3].filter(i => !set.includes(i));

const plans = [
  (e,c,v) => {
    const i = v ? 2 : 1;
    return row(`Cross on the ${e(i)} bell while I am holding the plate.`,
      `我按着符文时，在${c(i)}铃响的那一拍过桥。`,'while · 同一拍',[i],[i]);
  },
  (e,c,v) => {
    const i = v ? 2 : 1;
    return row(`Leave the plate up on the first bell. Cross on the ${e(i)} bell while I hold it down.`,
      `第一拍放开符文。到${c(i)}铃时，我按着符文，你过桥。`,'first / while · 第一拍与同时',[i],[i],[0]);
  },
  (e,c,v) => {
    const i = v ? 3 : 2;
    return row(`Press the plate for the first time on the ${e(i)} bell. Cross as soon as I press it.`,
      `在${c(i)}铃响时第一次按下符文。我一按下，你就过桥。`,'as soon as · 一……就……',[i],[i],exact([i]).filter(x => x < i));
  },
  (e,c,v) => {
    const i = v ? 2 : 0;
    return row(v ? `Hold the plate on the ${e(i)} bell and the one after it. Wait through the first of those two bells and cross on the next.` :
      `Wait on the ${e(i)} bell while I hold the plate. Cross on the following bell. I will still be holding it.`,
      `我在${c(i)}铃按住符文时，你先等一拍。下一拍过桥，我仍按着符文。`,'following / still · 下一拍与仍然',[i+1],[i,i+1]);
  },
  (e,c,v) => {
    const allowed = v ? [0,2] : [1,2];
    const [a,b]=allowed;
    return row(`Cross on either the ${e(a)} bell or the ${e(b)} bell while I hold the plate. Leave it up on the other two bells.`,
      `我按着符文时，在${c(a)}铃或${c(b)}铃任选一拍过桥。另外两拍要放开符文。`,'either … or · 两拍中任选一拍',allowed,[],exact(allowed));
  },
  (e,c,v) => {
    const i = v ? 0 : 3;
    return row(`Hold the plate on the ${e(i)} bell only. Cross while the plate is down.`,
      `只在${c(i)}铃按下符文。趁符文按下时过桥。`,'only / while · 仅在指定的一拍',[i],[i],exact([i]));
  },
  (e,c,v) => {
    const a = v ? 1 : 0, b = v ? 3 : 2;
    return row(`Hold the plate from the ${e(a)} bell through the ${e(b)} bell. Leave it up on any other bell. Cross on the ${e(b)} bell.`,
      `从${c(a)}铃按住符文，一直到${c(b)}铃，末拍也按着。其他拍放开，在${c(b)}铃过桥。`,'from … through · 包括首尾两拍',[b],[a,a+1,b],exact([a,a+1,b]));
  },
  (e,c,v) => {
    const i = v ? 1 : 2;
    const held = [0,1,2,3].slice(0,i+1);
    return row(`Press the plate on the first bell. Keep it down until the ${e(i)} bell is over, then let go. Cross on the last bell before I let go.`,
      `第一拍按下符文。一直按到${c(i)}铃结束，之后放开。请在我松开前的最后一拍过桥。`,'until … is over · 按到这拍结束',[i],held,exact(held));
  },
  (e,c,v) => {
    const i = v ? 1 : 2;
    return row(v ? `Before the ${e(i)} bell, keep the plate up. Hold it from that bell to the end. Cross as soon as the bridge lights up.` :
      `Keep the plate up until the ${e(i)} bell. Press it on that bell and keep it down for the rest. Cross at the first chance.`,
      `在${c(i)}铃之前放开。从这拍起按到结束，一有机会就过桥。`,'until / at the first chance · 一直等到第一拍能过',[i],
      [0,1,2,3].filter(x=>x>=i),[0,1,2,3].filter(x=>x<i));
  },
  (e,c,v) => {
    const i = v ? 1 : 2;
    const start = v ? 0 : 1;
    return row(`Hold the plate on the two bells from ${e(start)} to ${e(i)}. Leave it up for the other two. Cross on the second of those two bells.`,
      `从${c(start)}铃到${c(i)}铃共两拍要按住，另外两拍放开。在那两拍中的第二拍过桥。`,'second of those two · 这两拍里的第二拍',[i],[start,i],exact([start,i]));
  },
  (e,c,v) => {
    const i = v ? 0 : 2;
    return row(v ? `Starting on the ${e(i)} bell, press the plate for two bells in a row, and no more. Cross one bell after I start.` :
      `Hold the plate for exactly two bells in a row, starting at the ${e(i)} bell. Cross one bell after I start holding it.`,
      `从${c(i)}铃开始，只连续按住两拍。开始按住之后一拍过桥。`,'in a row / one bell after · 连续与之后一拍',[i+1],[i,i+1],exact([i,i+1]));
  },
  (e,c,v) => {
    const i = v ? 1 : 0;
    const before = [0,1,2,3].filter(x=>x<i);
    return row(v ? `Begin holding the plate on the ${e(i)} bell. Wait through that bell and the next one. Cross on the following bell while I still have it down.` :
      `Start holding the plate on the ${e(i)} bell. Wait through that bell and the next one. Cross on the following bell while I am still holding it.`,
      `从${c(i)}铃开始按住，等两拍结束（包含开始按的那一拍）。接下来一拍我继续按，你过桥。`,'following / still · 两拍结束后仍要按住',[i+2],[i,i+1,i+2],before);
  },
  (e,c,v) => {
    const i=v?1:0;
    return row(`Hold the plate on the ${e(i)} bell only. Cross one bell later.`,`只在${c(i)}铃按住符文，后一拍过桥。`,
      'one bell later · 后一拍',[i+1],[i],exact([i]));
  },
  (e,c,v) => {
    const i=v?0:2;
    return row(`Press the plate on the ${e(i)} bell. Cross on the very next bell, after I release it.`,
      `在${c(i)}铃按住。紧接下一拍，我放开后过桥。`,'very next / after · 紧接下一拍',[i+1],[i],[i+1]);
  },
  (e,c,v) => {
    const i=v?0:1;
    return row(`Hold the plate on both the ${e(i)} and the ${e(i+1)} bells. Cross as soon as I let go on the ${e(i+2)} bell.`,
      `${c(i)}铃和${c(i+1)}铃都要按住。${c(i+2)}铃一放开，你就过桥。`,'both / as soon as · 两拍都要，与松开的瞬间',[i+2],[i,i+1],[i+2]);
  },
  (e,c,v) => {
    const i=v?2:3;
    return row(`Cross on the ${e(i)} bell. Release the plate as that bell rings, just after holding it on the previous bell. Leave it up on every other bell.`,
      `在${c(i)}铃过桥。上一拍按住，这一拍铃响时放开。其他拍都放开。`,'previous / just after · 上一拍与紧接之后',[i],[i-1],exact([i-1]));
  },
  (e,c,v) => {
    const i=v?2:1;
    return row(`Keep the plate up on the first bell. Cross immediately after the ${e(i)} bell, when the plate comes back up.`,
      `第一拍放开。在${c(i)}铃的后一拍，等符文回弹时立刻过桥。`,'immediately after · 紧接的下一拍',[i+1],[i],[0,i+1]);
  },
  (e,c,v) => {
    const allowed=v?[1,2]:[2,3];
    const [a,b]=allowed;
    return row(`Choose either the ${e(a)} or the ${e(b)} bell to cross. Hold the plate on the bell just before your crossing. Release it when you cross.`,
      `在${c(a)}铃和${c(b)}铃中选一拍过桥，过桥前一拍按住，过桥时放开。`,'either / just before · 两拍任选，紧邻的前一拍',allowed);
  },
  (e,c,v) => {
    const i=v?2:1;
    return row(`Hold the plate on every bell except the ${e(i)} bell. Cross when the plate is up.`,
      `除了${c(i)}铃，其他拍都要按下符文。符文放开时过桥。`,'except · 把这一拍排除',[i],exact([i]),[i]);
  },
  (e,c,v) => {
    const i=v?0:3;
    const description=v?'the last three bells':'the first three bells';
    return row(`Keep the plate down on ${description}. Cross on the only remaining bell.`,
      `在${v?'最后三拍':'开头三拍'}按住。在唯一剩下的一拍过桥。`,'only remaining · 剩下唯一的一拍',[i],exact([i]),[i]);
  },
  (e,c,v) => {
    const i=v?1:3;
    return row(`Keep the plate down unless the ${e(i)} bell is ringing. Cross during that bell.`,
      `除非${c(i)}铃响，否则都按住。就在那拍过桥。`,'unless · 意思是除非',[i],exact([i]),[i]);
  },
  (e,c,v) => {
    const allowed=v?[0,3]:[1,2];
    return row(v?'Keep the plate down on both middle bells. Cross at either end of the sequence, while I am off the plate.':
      'Keep the plate down on both the first and last bells. Cross on either middle bell, while I am off the plate.',
      v?'中间两拍都按住。首尾任选一拍，我松开时过桥。':'首尾两拍都按住。中间任选一拍，我松开时过桥。',
      'both / either · 两拍都要，与可以任选',allowed,exact(allowed));
  },
  (e,c,v) => {
    const i=v?3:2;
    return row(`Do not cross before the ${e(i)} bell. Hold the plate on every bell except that one.`,
      `不要在${c(i)}铃之前过桥。除了那拍，其余拍都按住。`,'not before / except · 不得提前，与排除一拍',[i],exact([i]),[i]);
  },
  (e,c,v) => {
    const i=v?1:2;
    return row(`Cross after the ${e(i-1)} bell and before the ${e(i+1)} bell. Hold the plate on all three bells when you are not crossing.`,
      `在${c(i-1)}铃之后、${c(i+1)}铃之前过桥。没过桥的另外三拍都按住。`,'after … and before · 找到两拍之间',[i],exact([i]),[i]);
  },
];

const orders = [
  ['amber','jade','blue','silver'], ['silver','amber','jade','blue'],
  ['jade','silver','blue','amber'], ['blue','jade','amber','silver'],
  ['blue','amber','silver','jade'], ['silver','blue','jade','amber'],
];

export const missions = plans.map((plan, id) => {
  const zone = Math.floor(id / 6);
  const forms = [false,true].map((variant) => {
    const order = orders[(id + (variant ? 3 : 0)) % orders.length];
    return {...plan(i=>colors[order[i]].name,i=>colors[order[i]].cn,variant),order};
  });
  return {id,zone,forms};
});

export function lights(rule, tones, beat) {
  if (rule === 'up') return tones[beat] === false;
  if (rule === 'pulse') return tones[beat-1] === true && tones[beat] === false;
  return tones[beat] === true;
}

export function inspect(mission, form, tones, crossing) {
  if (crossing === null) return ['还没有过桥', '回放时选一拍前进。'];
  if (!form.allowed.includes(crossing)) return ['过桥拍子不对', '对照英文口令中的 ' + form.keyword + '。'];
  const rule = areas[mission.zone];
  if (!lights(rule.rule,tones,crossing)) return ['过桥时桥没有亮', rule.detail + '。检查回声录制。'];
  const index = form.down.find(i=>!tones[i]);
  if (index !== undefined) return ['有一拍少按了', '看看第 ' + (index+1) + ' 拍，再读读 ' + form.keyword + '。'];
  const extra = form.up.find(i=>tones[i]);
  if (extra !== undefined) return ['有一拍需要放开', '看看第 ' + (extra+1) + ' 拍，再读读 ' + form.keyword + '。'];
  return null;
}
