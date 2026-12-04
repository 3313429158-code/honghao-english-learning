export const jobs = [
  {verb:'tighten',done:'tightened',tool:'扳手',mark:'↻',condition:['loose','loose'],label:'拧紧'},
  {verb:'replace',done:'replaced',tool:'备用件',mark:'⇄',condition:['broken','damaged'],label:'更换'},
  {verb:'repaint',done:'repainted',tool:'漆刷',mark:'▰',condition:['faded','faded'],label:'重新上漆'},
  {verb:'clean',done:'cleaned',tool:'软布',mark:'▤',condition:['dusty','covered in dust'],label:'擦干净'}
];

const boards = [
 ['骆驼货车',[['wheel','木轮',false],['axle','车轴',false],['bolts','螺栓',true]]],
 ['小剧场道具箱',[['handle','提手',false],['hinges','铰链',true],['latch','搭扣',false]]],
 ['山羊送货车',[['screws','螺钉',true],['seat','座板',false],['wheels','车轮',true]]],
 ['木偶戏台',[['steps','台阶',true],['rail','扶手',false],['panels','围板',true]]],
 ['驿站长凳',[['seat','椅面',false],['legs','椅腿',true],['backrest','椅背',false]]],
 ['木偶更衣柜',[['knobs','旋钮',true],['door','柜门',false],['hinges','铰链',true]]],
 ['赶集手推车',[['grip','把手套',false],['handles','手把',true],['rail','栏杆',false]]],
 ['木偶乐箱',[['clasps','锁扣',true],['lid','箱盖',false],['straps','带子',true]]]
];

const orders = [
 [0,0,0],[1,1,1],[2,1,2],[3,0,3],
 [4,1,0],[5,1,1],[6,2,3],[7,1,2],
 [0,2,0],[1,0,1],[2,2,3],[3,2,2],
 [4,0,3],[5,2,1],[6,1,2],[7,0,0]
];
const capital=text=>text.charAt(0).toUpperCase()+text.slice(1);

export default {
  no:46,mode:'repair',title:'木偶修理铺',style:'木偶定格',
  skill:'英语写作 · 一般过去时的被动语态',
  help:'看英文工单，点要修的零件和工具，再写一句英文回执，说明哪个零件已经修好了。',
  pairs:orders,
  make(entry,variant,id){
    const [boardId,partId,jobId]=entry;
    const old=boards[boardId][1][partId];
    const board=boards[(boardId+variant*3)%boards.length];
    const part=variant===0?old:board[1].find(candidate=>candidate[2]===old[2]);
    const [word,name,plural]=part;
    const these=plural?'are':'is';
    const was=plural?'were':'was';
    const job=jobs[jobId];
    const condition=job.condition[variant===0?0:1];
    const text=variant===0?capital('the '+word)+' '+these+' '+condition+'. Please '+job.verb+' '+(plural?'them':'it')+'.'
      :'Please '+job.verb+' the '+word+' before the show. '+capital(plural?'they':'it')+' '+these+' '+condition+'.';
    const parts=board[1].slice();
    const offset=(id+variant)%parts.length;
    const arranged=parts.slice(offset).concat(parts.slice(0,offset));
    const answer='The '+word+' '+was+' '+job.done+'.';
    return {board:board[0],parts:arranged,partIndex:arranged.indexOf(part),name,word,plural,was,jobIndex:jobId,
      speech:text,prompt:[['zh-CN',board[0]+' · '+(variant?'新工单':'待修工单')],['en',text]],
      hint:'修的是'+name+'。写回执时，the '+word+' '+(plural?'是复数，用 were':'是单数，用 was')+'。'+job.verb+' 的过去分词是 '+job.done+'。',
      explain:'修理完成。回执例句 “'+answer+'”',
      answer};
  }
};
