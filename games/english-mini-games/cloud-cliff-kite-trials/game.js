export const stateNames = {
  line: ['1 格', '2 格', '3 格', '4 格', '5 格'],
  sail: ['收拢', '半展', '全展'],
  rudder: ['左倾', '回正', '右倾']
};
export const rigLabels = { line: '绳轮', sail: '翼帆', rudder: '尾舵' };
const number = ['', 'one', 'two', 'three', 'four', 'five'];
const notches = n => number[n] + (n === 1 ? ' notch' : ' notches');
const commands = {
  in: {axis:'line', line:(a,b)=>'Reel in ' + notches(a-b) + ' of line.', clue:'reel in 是把线卷回来。'},
  out: {axis:'line', line:(a,b)=>'Let out ' + notches(b-a) + ' of line.', clue:'let out 是把线放出去。'},
  shorten: {axis:'line', line:(a,b)=>'Shorten the line by ' + notches(a-b) + '.', clue:'shorten by 表示缩短多少。'},
  extend: {axis:'line', line:(a,b)=>'Lengthen the line by ' + notches(b-a) + '.', clue:'lengthen by 表示加长多少。'},
  set: {axis:'line', line:(_,b)=>'Set the line to notch ' + number[b+1] + '.', clue:'set to 后面是要到达的位置。'},
  wind: {axis:'line', line:(a,b)=>'Wind in ' + notches(a-b) + ' of line.', clue:'wind in 是转动绳轮收线。这里的 wind 读 /waɪnd/。'},
  pay: {axis:'line', line:(a,b)=>'Pay out ' + notches(b-a) + ' of line.', clue:'pay out 在这里表示逐渐放线。'},
  keepLine: {axis:'line', line:()=> 'Keep the same line length.', clue:'keep the same 表示保持原有长度。'},
  open: {axis:'sail', line:()=> 'Unfold the sail all the way.', clue:'all the way 表示展到最大。'},
  spread: {axis:'sail', line:()=> 'Open the sail halfway.', clue:'halfway 表示只到一半。'},
  pack: {axis:'sail', line:()=> 'Fold the sail completely.', clue:'fold 是收拢，completely 表示完全到位。'},
  keepSail: {axis:'sail', line:()=> 'Leave the sail as it is.', clue:'leave ... as it is 表示保持原样。'},
  left: {axis:'rudder', line:()=> 'Tilt the tail to the left.', clue:'tilt 指倾斜，注意后面说的方向。'},
  right: {axis:'rudder', line:()=> 'Angle the tail to the right.', clue:'angle 在这里是把舵调整到有倾角。'},
  straight: {axis:'rudder', line:()=> 'Straighten the tail.', clue:'straighten 是把有倾角的尾舵回正。'},
  keepTail: {axis:'rudder', line:()=> 'Keep the tail in its current position.', clue:'current position 指本关一开始的位置。'}
};

// Each set uses the same expressions across three starts. A missing axis stays where it began.
// Settings are [line index, sail, tail], from short to long, folded to open, and left to right.
const pairs = [
  {places:['金翼起风台','赤石风口','云藤台'], words:['in','open'], runs:[[[2,0,1],[1,2,1]],[[4,1,0],[2,2,0]],[[3,0,2],[2,2,2]]]},
  {places:['云海回旋台','青岩风谷','风筝坡'], words:['out','left'], runs:[[[0,2,1],[2,2,0]],[[1,1,2],[2,1,0]],[[2,2,1],[4,2,0]]]},
  {places:['薄云侧风台','月牙石梁','白岩长脊'], words:['spread','right'], runs:[[[2,2,0],[2,1,2]],[[3,0,1],[3,1,2]],[[1,2,1],[1,1,2]]]},
  {places:['山崖收帆台','鹿角亭','风幕岗'], words:['shorten','pack'], runs:[[[4,2,0],[2,0,0]],[[2,1,1],[1,0,1]],[[3,2,2],[2,0,2]]]},
  {places:['长线观云台','谷口小站','岩桥外台'], words:['extend','straight'], runs:[[[0,1,2],[2,1,1]],[[2,2,0],[3,2,1]],[[1,1,2],[4,1,1]]]},
  {places:['刻度校准台','流霞洞口','龙脊岗'], words:['set','open','left'], runs:[[[3,0,2],[1,2,0]],[[0,1,1],[3,2,0]],[[2,0,2],[4,2,0]]]},
  {places:['回收演练台','初雪驿','悬松台'], words:['wind','pack','straight'], runs:[[[3,1,0],[2,0,1]],[[4,2,2],[2,0,1]],[[2,2,0],[0,0,1]]]},
  {places:['银线远飞台','三松塔','溪云角'], words:['pay','spread','right'], runs:[[[0,0,0],[2,1,2]],[[1,2,1],[4,1,2]],[[2,0,0],[3,1,2]]]},
  {places:['定线转向台','黄岩哨塔','露水台'], words:['keepLine','open','right'], runs:[[[1,0,1],[1,2,2]],[[4,1,0],[4,2,2]],[[2,0,1],[2,2,2]]]},
  {places:['保帆过峡台','桐叶峡','山鹰岗'], words:['out','keepSail','left'], runs:[[[1,1,2],[3,1,0]],[[0,2,1],[1,2,0]],[[1,0,2],[4,0,0]]]},
  {places:['定舵收线台','北崖角','棉云坡'], words:['in','spread','keepTail'], runs:[[[4,2,2],[1,1,2]],[[2,0,0],[1,1,0]],[[3,2,1],[1,1,1]]]},
  {places:['侧风回收台','云泉站','铜松门'], words:['right','shorten','pack'], runs:[[[3,2,0],[2,0,2]],[[2,1,1],[0,0,2]],[[4,2,0],[1,0,2]]]},
  {places:['出云展翼台','茶石峰','晴涧北口'], words:['open','extend','left'], runs:[[[0,0,2],[3,2,0]],[[2,1,1],[4,2,0]],[[1,0,2],[2,2,0]]]},
  {places:['平舵滑行台','长草崖','云鹿角'], words:['straight','spread','set'], runs:[[[4,2,0],[2,1,1]],[[0,0,2],[3,1,1]],[[1,2,0],[0,1,1]]]},
  {places:['逆风半展台','晚风柱','落霞崖'], words:['left','wind','spread'], runs:[[[4,0,2],[1,1,0]],[[3,2,1],[2,1,0]],[[2,0,2],[0,1,0]]]},
  {places:['云顶终点台','白浪天台','金雾峰'], words:['pay','straight','open'], runs:[[[1,1,0],[4,2,1]],[[0,0,2],[2,2,1]],[[2,1,0],[3,2,1]]]}
];

const settings = values => Object.fromEntries(Object.keys(rigLabels).map((axis,i)=>[axis,values[i]]));
export default {
  no:57, mode:'kitetrials', title:'云崖风筝试飞场', style:'夸张神话3D',
  skill:'读英文口令 · 收放绳、调翼帆、转尾舵',
  help:'按英文口令调好风筝，再点「试飞」。没有提到的部件保持原样。点「清空操作」能回到本关的起始位置。',
  pairs,
  make(entry,variant,id){
    const [start,goal] = entry.runs[variant].map(settings);
    const instructions = entry.words.map(word=>commands[word]);
    const speech = instructions.map(({axis,line})=>line(start[axis],goal[axis])).join(' ');
    return {
      id, start, goal, instructions, speech,
      prompt:[['zh-CN',entry.places[variant]+' · '+(variant?'回练口令':'试飞口令')],['en',speech]],
      hint:instructions.map(x=>x.clue).join(' '),
      explain:(goal.sail===0?'收帆回收完成。':'试飞成功！')+'绳轮 ' +stateNames.line[goal.line]+'，翼帆'+stateNames.sail[goal.sail]+'，尾舵'+stateNames.rudder[goal.rudder]+'。'
    };
  }
};
