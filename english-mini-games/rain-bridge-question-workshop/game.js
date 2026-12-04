const cards=[
  [['Where','is','the old library'],['Where','is','the riverside cafe'],['Where','is','the ticket desk']],
  [['When','is','the next show'],['When','is','the lantern festival'],['When','is','the school fair']],
  [['How far','is','the station'],['How far','is','the art museum'],['How far','is','the bus stop']],
  [['Where','are','the public toilets'],['Where','are','the lockers'],['Where','are','the bicycle racks']],
  [['When','will','the museum',['reopen']],['When','will','the gate',['open']],['When','will','the bridge',['close']]],
  [['Where','can','we',['buy tickets']],['Where','can','we',['rent a bike']],['Where','can','we',['get a map']]],
  [['How long','will','the ride',['take']],['How long','will','the walk',['take']],['How long','will','the repair',['take']]],
  [['How early','should','I',['arrive']],['Which path','should','I',['take']],['What','should','I',['bring']]],
  [['What time','does','the library',['close','closes','closed']],['What time','does','the bus',['leave','leaves','left']],['When','does','the show',['begin','begins','began']]],
  [['Where','does','the bus',['stop','stops','stopped']],['Where','does','the old path',['end','ends','ended']],['Where','does','the ferry',['dock','docks','docked']]],
  [['Where','do','the boats',['leave from','leaves from','left from']],['When','do','the shops',['open','opens','opened']],['When','do','the lessons',['start','starts','started']]],
  [['How often','do','the buses',['run','runs','ran']],['How often','do','the lights',['change','changes','changed']],['How often','do','the ferries',['sail','sails','sailed']]],
  [['When','did','the last bus',['leave','leaves','left']],['When','did','the bridge',['open','opens','opened']],['When','did','the rain',['start','starts','started']]],
  [['Where','did','Nora',['go','goes','went']],['Where','did','Mai',['put the map','puts the map','put the map']],['Where','did','Eli',['find the key','finds the key','found the key']]],
  [['Why','did','the ferry',['stop','stops','stopped']],['Why','did','the shop',['close','closes','closed']],['Why','did','the driver',['turn back','turns back','turned back']]],
  [['How','did','the cyclist',['get here','gets here','got here']],['How','did','the guide',['find the path','finds the path','found the path']],['How','did','the group',['cross the river','crosses the river','crossed the river']]]
];
const pastEnding={do:0,does:1,did:2};
const prefix='Could you tell me';
const cardIds=(verb)=>verb?['aux','subject','verb']:['aux','subject'];
export default {
  no:56,mode:'askbridge',title:'雨后问路台',style:'都市青春二维',
  skill:'英语间接疑问句 · 让词块回到陈述语序',
  help:'问词已经固定。点一个词块，用左移或右移改位置。需要时回收助动词，再替换实义动词的形式。',
  pairs:cards,
  make(entry,variant,id){
    const [wh,aux,subject,verbs]=entry[variant];
    const remove=Object.hasOwn(pastEnding,aux);
    const initial=cardIds(verbs);
    const verb=verbs?.[pastEnding[aux]??0];
    const answer=remove?['subject','verb']:verbs?['subject','aux','verb']:['subject','aux'];
    const source=[wh,aux,subject,verbs?.[0]].filter(Boolean).join(' ')+'?';
    const clue=remove?'把 '+aux+' 放进回收盒，保留原来的人称和时态，用 '+verb+'。':'主语要在 '+aux+' 前面，'+aux+' 要留在句子里。';
    const sentence=[prefix,wh.toLowerCase(),subject,remove?null:aux,verb].filter(Boolean).join(' ')+'?';
    return {prefix,wh:wh.toLowerCase(),aux,subject,remove,initial,answer,verbs:verbs?[...new Set(verbs)]:[],verb,
      prompt:[['zh-CN',(variant?'换一句问路回练':'原来的直接问句')+' · 用 Could you tell me… 改写'],['en',source]],
      speech:source,
      hint:'间接疑问句里面用陈述语序，问词后面先放主语。'+clue,
      explain:sentence+' '+clue};
  }
};
