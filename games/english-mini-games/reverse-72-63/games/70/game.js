import {mount,done,retry,waitFor,content} from '../../play.js';

const main = [
  ["I", "am", "I'm", "ready to plant the beans."], ["you","are","you're","right about the soil."],
  ["we","are","we're","working in the garden."], ["they","are","they're","waiting by the gate."],
  ["it","is","it's","time to pick the peas."], ["she","is","she's","watering the plants."],
  ["he","is","he's","making a new sign."], ["that","is","that's","my smallest pot."],
  ["do","not","don't","touch the young leaves."], ["does","not","doesn't","need much water."],
  ["did","not","didn't","see the snail."], ["is","not","isn't","too heavy."],
  ["are","not","aren't","open yet."], ["was","not","wasn't","ready yesterday."],
  ["were","not","weren't","in this box."], ["can","not","can't","reach that shelf."],
  ["I","have","I've","planted three kinds of beans."], ["we","have","we've","found the missing seeds."],
  ["you","will","you'll","need a bigger bag."], ["they","will","they'll","be here soon."],
  ["she","will","she'll","paint the wheel red."], ["he","would","he'd","like a green pot."],
  ["it","will","it'll","rain before lunch."], ["we","would","we'd","rather walk to town."]
];
const alternate = [
  'late for the school play.', 'next in line.', 'baking bread.', 'at the bus stop.',
  'nearly five o’clock.', 'taking the train.', 'looking for his keys.', 'the correct answer.',
  'step on the wet floor.', 'know the song.', 'hear the bell.', 'warm enough.',
  'on the top shelf.', 'there at noon.', 'ready to go.', 'ride a bicycle yet.',
  'finished the last page.', 'saved a seat for you.', 'find it near the door.', 'send us a photo.',
  'meet us there.', 'rather stay home.', 'take only a minute.', 'love to join you.'
];
const lead = {does:'Nina ', did:'Ben ',is:'This bag ',are:'The shops ',was:'The cart ',were:'The tools ',can:'I '};
const reviewLead = {does:'Mia ',did:'Jay ',is:'The soup ',are:'The cups ',was:'Our bus ',were:'The players ',can:'My brother '};
function make([one,two,target,ending],n,inReview=false){
  const prefix = (inReview?reviewLead:lead)[one] ?? '';
  const addSpace = one==='can' ? '' : ' ';
  const words = one+addSpace+two;
  return {
    letters:[...one,...two], split:addSpace?one.length:null, target,
    prompt:'Make the words in brackets shorter: '+prefix+'['+(prefix ? words : words[0].toUpperCase()+words.slice(1))+'] '+(inReview?alternate[n]:ending),
    chapter:n<8?'Be 动词':n<16?'否定缩写':'助动词与将来', hint:'目标是 '+target+'。去掉多余的字母，在剩下的两段之间放一个撇号。'
  };
}
function stamp(t,m){
  return t.letters.map((ch,i)=>(m.apostrophe===i?"’":'')+(m.cut.includes(i)?'':ch)).join('')+(m.apostrophe===t.letters.length?'’':'');
}
mount({
  id:'70',title:'黏土缩写铺',style:'英式黏土喜剧',skin:'clay',
  action:'用手指捏掉字母，再压一个撇号。',check:'压出缩写',reset:true,
  help:'点字母可以捏掉或恢复。再点下方的缝隙放撇号。方括号里是需要缩写的部分。',
  finish:'The clay tiles are ready for the garden signs.',
  rounds:main.map((data,n)=>make(data,n)),review:main.map((data,n)=>make(data,n,true)),
  start:()=>({cut:[],apostrophe:-1}),
  render(t,m,solved){
    return `<div class="clay-tray${solved?' stamped':''}"><div class="label">黏土字条</div>
      <div class="letter-row" style="--count:${t.letters.length}">${t.letters.map((ch,i)=>`<button class="clay-letter${i===t.split?' split':''}" data-act="l${i}" aria-label="第 ${i+1} 个字母 ${ch}" aria-pressed="${m.cut.includes(i)}">${ch}<small aria-hidden="true">${i+1}</small></button>`).join('')}</div>
      <div class="label">撇号放在哪里？</div><div class="punch-row" style="--count:${t.letters.length+1}">${Array.from({length:t.letters.length+1},(_,i)=>`<button data-act="a${i}" aria-pressed="${m.apostrophe===i}" aria-label="${i===0?'最前面':'第 '+i+' 个字母之后'}">${m.apostrophe===i?'’':`<span class="dot">·</span><span class="punch-num">${i===0?'最前':i+' 后'}</span>`}</button>`).join('')}</div>
      <output class="clay-result" aria-label="现在的缩写">${content(stamp(t,m))||'　'}</output></div>`;
  },
  move(_t,m,id){
    const n=Number(id.slice(1));
    if(id[0]==='a') return {...m,apostrophe:m.apostrophe===n?-1:n};
    return {...m,cut:m.cut.includes(n)?m.cut.filter(i=>i!==n):[...m.cut,n]};
  },
  judge(t,m){
    if(!m.cut.length||m.apostrophe<0) return waitFor('捏掉需要省略的字母，再放上撇号。');
    const answer=stamp(t,m).replace('’',"'");
    if(answer===t.target) return done('压印完成。'+t.target+' 是这句里的正确缩写。');
    if(answer.replace("'","")===t.target.replace("'","")) return retry('字母保留对了。把撇号挪到正确的缝隙。');
    return retry('再看两个原词。留下缩写中要读出来的字母。');
  }
});
