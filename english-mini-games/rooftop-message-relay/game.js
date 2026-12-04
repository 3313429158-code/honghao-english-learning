const speakers = [
  ['Lily','she','莉莉'],['Tom','he','汤姆'],['Mia','she','米娅'],['Leo','he','利奥'],
  ['Nina','she','妮娜'],['Ben','he','本'],['Ruby','she','露比'],['Owen','he','欧文']
];
const tasks=[
  [0,0,['water the mint','cover the seedlings','move the pots']],
  [0,1,['plant the peas','pick the tomatoes','fill the watering can']],
  [0,2,['bring the garden map','share the seeds','hang the plant labels']],
  [0,3,['check the lettuce','open the gate','set out the pots']],
  [1,4,['planting onions','painting the signs','counting the pots']],
  [1,5,['watering the beans','reading the instructions','tying the plants']],
  [1,6,['cleaning the tools','moving the mint','setting up a table']],
  [1,7,['measuring the bed','watching the bees','checking the gate']],
  [2,0,['planted the basil','moved the bench','cleaned the pots']],
  [2,1,['watered the flowers','picked the peas','carried the soil']],
  [2,2,['found the keys','brought the pots','made the labels']],
  [2,3,['opened the gate','fixed the hose','washed the trays']],
  [3,4,['can fix the pump','can reach the top shelf','can carry the basket']],
  [3,5,['can read the seed labels','can move the bench','can lift the tray']],
  [3,6,['can bring the gloves','can share the seeds','can fetch the key']],
  [3,7,['can water the seedlings','can close the gate','can draw the garden plan']]
];

const forms=[
  {original:a=>'will '+a,reported:a=>'would '+a,wrong:a=>'can '+a,time:'tomorrow',changed:'the next day',detail:'will → would，tomorrow → the next day'},
  {original:a=>'am '+a,reported:a=>'was '+a,wrong:a=>'were '+a,time:'now',changed:'at that moment',detail:'am → was，now → at that moment'},
  {original:a=>a,reported:a=>'had '+a,wrong:a=>'has '+a,time:'yesterday',changed:'the day before',detail:'一般过去时 → had ＋过去分词，yesterday → the day before'},
  {original:a=>a,reported:a=>'could '+a.slice(4),wrong:a=>'will '+a.slice(4),time:'today',changed:'that day',detail:'can → could，today → that day'}
];

function rotate(values,times){
  const offset=times%values.length;
  return [...values.slice(offset),...values.slice(0,offset)];
}
export default {
  no:49,mode:'relay',title:'屋顶传话站',style:'清新简笔二维',
  skill:'英语间接引语 · 切换人称、动词和时地词',
  help:'读花园里录下的原话。一周后，你在别处向朋友转述，调好三个窗口，再把完整口信送出去。',
  pairs:tasks,
  make(entry,variant,id){
    const [type,person,actions]=entry;
    const [name,pronoun,cn]=speakers[(person+variant*3)%speakers.length];
    const form=forms[type];
    const action=actions[variant];
    const original='I '+form.original(action)+' here '+form.time+'.';
    const lead=name+' said that ';
    const answer=[pronoun,form.reported(action),'there '+form.changed];
    const context='一周后，你在社区活动室转述'+cn+'在屋顶花园里说的话。用过去时的转述形式。';
    const pronouns=[pronoun,'I',pronoun==='she'?'he':'she'];
    const verbs=[answer[1],form.original(action),form.wrong(action)];
    const times=[answer[2],'here '+form.changed,'there '+form.time,'here '+form.time];
    return {name,context,original,lead,answer,
      options:[rotate(pronouns,id+variant),rotate(verbs,id+variant+1),rotate(times,id+variant+2)],
      prompt:[['zh-CN',context],['en',name+' said, “'+original+'”']],
      speech:name+' said, '+original,
      hint:'I 指原话里的说话人 '+name+'，这里改为 '+pronoun+'。现在你在别处，here 改成 there。'+form.detail+'。',
      explanation:[
        '原话里的 I 指 '+name+'。转述时要从你的视角说出对方的身份。',
        '人称对了。注意开头的 said 是过去时，再核对原话里的动词怎么变。',
        '人称和动词对了。你已经换了地点，转述也发生在一周后，再检查时地词。'
      ],
      explain:lead+answer.join(' ')+'.'};
  }
};
