const people = [
  ['the painter','the guide',['painted the blue arch','mixed the red pigment','drew the small bird']],
  ['the cook','the baker',['made the soup','chopped the herbs','washed the rice']],
  ['the gardener','the farmer',['watered the flowers','grew the small roses','trimmed the hedge']],
  ['the musician','the dancer',['played the flute','wrote the tune','carried a drum']],
  ['the courier','the trader',['delivered the letter','brought the green parcel','carried the map']]
];
const things = [
  ['the scroll','the map',['showed the river','had three pictures','lay on the red table']],
  ['the cup','the jar',['had a broken handle','stood by the door','held the green paint']],
  ['the cart','the bicycle',['carried the fruit','blocked the lane','had a loose wheel']],
  ['the scarf','the coat',['kept me warm','had yellow stripes','belonged to Aya']],
  ['the bag','the basket',['held six apples','had a red ribbon','fell off the bench']]
];
const places = [
  ['the old well','the stone bridge',['a guide waited','people drew water','a traveller rested']],
  ['the market','the garden',['we bought fruit','a singer performed','a baker sold bread']],
  ['the library','the meeting hall',['I found the map','we read the story','May borrowed a book']],
  ['the cave','the courtyard',['we saw a mural','a fox hid','the artist worked']],
  ['the harbour','the station',['the crew met','Ada took a picture','our trip began']]
];
const capital = text => text.charAt(0).toUpperCase()+text.slice(1);
const chapter = {
  who:'人物题签 · 这段残句描写谁？',
  which:'物件题签 · 这段残句描写什么？',
  where:'地点题签 · 这件事发生在哪儿？'
};

export default {
  no:43,mode:'mural',title:'壁画接句师',style:'敦煌壁画',
  skill:'英语关系从句 · 找指代、去重复、接句',
  help:'读两句英文。先点主句里要补充说明的人、物或地点，再刮掉残句里重复的部分，接上关系词。',
  pairs:[people,things,places].flatMap((rows,i)=>rows.map(row=>({row,connector:['who','which','where'][i]}))),
  make({row,connector},variant,id) {
    const [target,other,acts]=row;
    const action=acts[variant];
    const place=connector==='where';
    const flip=(id+variant)%2===1;
    const names=flip?[other,target]:[target,other];
    const edge=flip?1:0;
    let frame;
    if(place) frame=variant===0 ? ['We passed ',' and ','.'] : ['I took notes about ',' and ','.'];
    else if(connector==='who') frame=variant===0 ? ['I spoke to ',' and ','.'] : ['We saw ',' talking with ','.'];
    else frame=variant===0 ? ['I photographed ',' and ','.'] : ['We moved ',' away from ','.'];
    const tokens=place ? [action.split(' ')[0],action.split(' ').slice(1).join(' '),'there'] : [capital(target),action.split(' ')[0],action.split(' ').slice(1).join(' ')];
    const remove=place?2:0;
    const base=frame[0]+names[0]+frame[1]+names[1]+frame[2];
    const extra=place?capital(action)+' there.':capital(target)+' '+action+'.';
    const whereHint='地点残句里的 there 指 '+target+'。用 where 指回那个地点后，再检查 there 是否重复。';
    return {names,frame,edge,connector,tokens,remove,action,
      prompt:[['zh-CN',chapter[connector]],['en',base+'\n'+extra],...(place?[['en','Here, “there” means '+target+'.']]:[])],
      speech:base+' '+extra,
      hint:place?whereHint:'残句的主语重复说明了 '+target+'。用 '+connector+' 接上后，把重复的主语刮掉。',
      explain:base.replace(target,target+', '+connector+' '+action+(edge===0?',':''))
    };
  }
};
